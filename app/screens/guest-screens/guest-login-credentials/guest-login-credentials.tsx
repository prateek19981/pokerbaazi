import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  AnimationType,
  CustomFastText,
  CustomKeyboardAvoidingView,
  CustomPressable,
  CustomReanimatedFastText,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  ScreenHeader,
} from '@components'
import {
  addLoginEvent,
  FlowType,
  getSignInParams,
  isEmail,
  MfaType,
  SignInMethods,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  validate,
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { ERROR_CODES } from '@services'

import { makeStyles } from './guest-login-credentials.styles'
import { useNavigation } from '@react-navigation/native'
import { FadeInLeft } from 'react-native-reanimated'

const CODE_LENGTH = { min: 4, max: 28 }
const usernamePasswordConstraints = {
  emailUsername: {
    presence: true,
    length: {
      minimum: 2,
      maximum: 60,
      message: '^Invalid email/username characters',
    },
  },
  password: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: `^Your password must have ${CODE_LENGTH.min} to ${CODE_LENGTH.max} characters`,
    },
  },
}

interface LoginCredentialsProps {

}

const screenId = 'LoginCredentialsScreen'

interface IErrorMessageProps {
  errorMessage: string
}
export const ErrorMessage = (props: IErrorMessageProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { errorMessage } = props
  return (
    <View style={styles.ErrorTextContainer}>
      {errorMessage
        ? <CustomReanimatedFastText entering={FadeInLeft.springify()} style={styles.ErrorTextStyle} numberOfLines={1}>{errorMessage}</CustomReanimatedFastText>
        : null
      }
    </View>
  )
}

export const GuestLoginCredentials: React.FunctionComponent<LoginCredentialsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore

  const [isLoading, setLoading] = useState<boolean>(false)
  const [emailUsername, setEmailUsername] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState<string>('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState<string>('')
  const [secureTextEntry, setSecureTextEntry] = useState<boolean>(true)

  const disabled = !emailUsername || !password || isLoading

  const submitLoginDetails = async (emailUsername: string, password: string) => {
    setLoading(true)
    let keyType: 'email' | 'username'
    if (isEmail(emailUsername)) {
      keyType = 'email'
    } else {
      keyType = 'username'
    }

    const signInParams = await getSignInParams()
    const creds = {
      userKey: emailUsername,
      pass: password,
      key_type: keyType,
      extras: { ...signInParams }
    }
    try {
      console.log("HIT API===>", creds)
      const apiStatus = await store.AuthStore.signInCreds(creds)
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in success. MFA not required. Redirecting user to dashboard
        const isLoginSuccess = await store.AuthStore.login()
        if (isLoginSuccess) {
          await store.AuthStore.saveCredentials(creds.userKey, creds.pass)
          addLoginEvent(SignInMethods.SignInCredentials)
          store.AppStaticConfigStore.biometricsConfig?.enabled && store.BiometricsStore.enableBiometricsOnLogin()
        } else {
          setLoading(false)
        }
      } else {
        if (apiStatus && typeof apiStatus === 'object') {
          if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
            navigation.navigate('GuestOneTimePassword', {
              creds,
              apiStatus,
              phoneNo: apiStatus.userInfo?.phno?.number,
              flowType: FlowType.SignInCredential,
              mfaType: MfaType.CustomMfa,
              emailSent: !!apiStatus?.emailSent
            })
          } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
            navigation.navigate('GuestOneTimePassword', {
              creds,
              apiStatus,
              phoneNo: apiStatus.userInfo?.phno?.number,
              flowType: FlowType.SignInCredential,
              mfaType: MfaType.CustomMfa,
            })
          } else if ('errCode' in apiStatus) {
            if (apiStatus.errCode === ERROR_CODES.PHONE_NUMBER_NOT_VERIFIED) {
              const activateCreds = {
                key_type: creds.key_type,
                userKey: creds.userKey,
                pass: creds.pass,
              }
              navigation.navigate('GuestActivateLegacyUser', { activateCreds })
            } else if (apiStatus.errCode === ERROR_CODES.PASSWORD_EXPIRED) {
              navigation.navigate('GuestPasswordExpired', { userKey: creds.userKey, keyType: creds['key_type'] })
            }
          }
        }
        setLoading(false)
      }
    } catch (apiError) {
      setLoading(false)
    }
  }

  const onForgotPassword = () => {
    trackCustomEventFirebase(TRACK_EVENTS.FORGOT_PASSWORD_CLICKED, store.AuthStore)
    navigation.navigate('GuestForgotPassword')
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(usernamePasswordConstraints, { emailUsername, password })
    if (Object.keys(error).length) {
      if (error.emailUsername) {
        setErrorMsgForEmailUsername(error.emailUsername[0])
      }
      if (error.password) {
        setErrorMsgForPassword(error.password[0])
      }
    } else {
      submitLoginDetails(emailUsername, password)
      trackCustomEventFirebase(TRACK_EVENTS.LOGIN_EMAIL_DETAILS_ENTERED, store.AuthStore,
        {
          clicked_item_text: 'Login securely',
          clicked_item_section: screenId,
        }
      )
    }
  }

  const handleEmailUsernameChange = (text: string) => {
    setEmailUsername(text)
    setErrorMsgForEmailUsername('')
  }

  const handlePasswordChange = (text: string) => {
    setPassword(text)
    setErrorMsgForPassword('')
  }

  const toggleSecureTextEntry = useRef(() => {
    setSecureTextEntry(prevState => !prevState)
  }).current

  const PasswordIcon = useMemo(() => {
    return (
      <CustomTouchableOpacity style={styles.PasswordIcon} onPress={toggleSecureTextEntry}>
        <Icon name={secureTextEntry ? 'password-invisible-icon' : 'password-visible-icon'} size={18} color={colors.palette.blue04} />
      </CustomTouchableOpacity>
    )
  }, [secureTextEntry])

  useEffect(() => {
    (async () => {
      const username = await authDetails.getLastUsername()
      const password = await authDetails.getLastPassword(username)
      setEmailUsername(username || '')
      setPassword(password || '')
    })()
  }, [authDetails])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Log In'} containerStyle={styles.ScreenHeaderContainer} />
      <CustomKeyboardAvoidingView style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.InputContainer}>
            <ErrorMessage errorMessage={errorMsgForEmailUsername} />
            <CustomTextInput
              numberOfLines={1}
              onChangeText={handleEmailUsernameChange}
              onSubmitEditing={onSubmit}
              keyboardType={'email-address'}
              textContentType={'oneTimeCode'}
              value={emailUsername}
              autoCorrect={false}
              returnKeyType={'next'}
              autoFocus={true}
              secureTextEntry={false}
              editable={!isLoading}
              underlineColorAndroid={colors.palette.transparent}
              placeholder={'Username or email address'}
              placeholderTextColor={colors.palette.grey86}
              style={styles.InputTextStyle}
            />
          </View>
          <View style={styles.InputContainer}>
            <ErrorMessage errorMessage={errorMsgForPassword} />
            <CustomTextInput
              numberOfLines={1}
              onChangeText={handlePasswordChange}
              onSubmitEditing={onSubmit}
              keyboardType={'email-address'}
              textContentType={'oneTimeCode'}
              value={password}
              autoCorrect={false}
              returnKeyType={'go'}
              autoFocus={false}
              editable={!isLoading}
              underlineColorAndroid={colors.palette.transparent}
              placeholder={'Password'}
              placeholderTextColor={colors.palette.grey86}
              style={styles.InputTextStyle}
              secureTextEntry={secureTextEntry}
              maxLength={CODE_LENGTH.max}
            />
            {PasswordIcon}
          </View>
          <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={onForgotPassword}>
            <CustomFastText style={styles.ContactTextOne}>Forgot Password?</CustomFastText>
            <CustomFastText style={styles.ContactTextTwo}>Reset</CustomFastText>
          </CustomTouchableOpacity>
          <CustomPressable
            style={[styles.NextButtonContainer, disabled && styles.NextButtonContainerDisabled]}
            disabled={disabled}
            onPress={onSubmit}
            animationType={AnimationType.OPACITY}
          >
            {
              isLoading
                ? <ActivityIndicator color={colors.palette.white} />
                : <CustomFastText style={styles.NextText}>Log In Securely</CustomFastText>
            }
          </CustomPressable>
          <CustomTouchableOpacity style={styles.LoginWithPhoneNumber} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
            <CustomFastText style={styles.LoginText}>Log in using Phone Number</CustomFastText>
          </CustomTouchableOpacity>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
              <CustomFastText style={styles.NotMemberText}>Not a member? <CustomFastText style={[styles.NotMemberText, styles.RegisterText]}>Register</CustomFastText></CustomFastText>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </View>
  )
})
