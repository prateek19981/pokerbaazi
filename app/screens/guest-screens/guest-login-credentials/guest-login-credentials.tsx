import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CustomKeyboardAvoidingView, CustomPressable, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { addLoginEvent, Biometrics, FlowType, getSignInParams, isEmail, MfaType, SignInMethods, TRACK_EVENTS, trackCustomEventFirebase, validate } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { ERROR_CODES } from '@services'

import { makeStyles } from './guest-login-credentials.styles'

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
  navigation: any
}

const screenId = 'LoginCredentialsScreen'

export const GuestLoginCredentials: React.FunctionComponent<LoginCredentialsProps> = observer(({ navigation }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const authDetails = store.AuthStore

  const [isLoading, setLoading] = useState<boolean>(false)
  const [emailUsername, setEmailUsername] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState<string>('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState<string>('')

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
      const apiStatus = await store.AuthStore.signInCreds(creds)
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in success. MFA not required. Redirecting user to dashboard
        const isLoginSuccess = await store.AuthStore.login()
        if (isLoginSuccess) {
          await store.AuthStore.saveCredentials(creds.userKey, creds.pass)
          addLoginEvent(SignInMethods.SignInCredentials)
          store.AppStaticConfigStore.biometricsConfig?.enabled && Biometrics.enableBiometricsOnLogin(store.BiometricsStore.onEnableBiometrics)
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
                keyType: creds.key_type,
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
      store.OtpStore.startListeningForOTP()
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
          <View>
            <View style={styles.EmailWrapper}>
              <BetterInput
                keyboardType={'email-address'}
                value={emailUsername}
                returnKeyType={'next'}
                placeholderInsideTextInput={'Enter username or email'}
                isError={errorMsgForEmailUsername}
                errorText={errorMsgForEmailUsername}
                onChangeText={handleEmailUsernameChange}
                onSubmitEditing={onSubmit}
                autoFocus={false}
                editable={!isLoading}
                isUnderline={false}
                errorTextStyle={styles.ErrorText}
                style={styles.InputStyle}
              />
            </View>
            <View style={styles.PasswordWrapper}>
              <BetterInput
                placeholderInsideTextInput={'Enter password'}
                value={password}
                style={styles.InputStyle}
                returnKeyType={'done'}
                secureTextEntry={true}
                isError={errorMsgForPassword}
                errorText={errorMsgForPassword}
                onChangeText={handlePasswordChange}
                onSubmitEditing={onSubmit}
                autoFocus={false}
                editable={!isLoading}
                maxLength={CODE_LENGTH.max}
                isUnderline={false}
                errorTextStyle={styles.ErrorText}
              />
            </View>
            <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={onForgotPassword}>
              <CustomText style={styles.ContactTextOne}>Forgot Password?</CustomText>
              <CustomText style={styles.ContactTextTwo}>RESET</CustomText>
            </CustomTouchableOpacity>
            <View style={styles.LoginButtonWrapperContainer}>
              <CustomPressable
                style={[styles.NextButtonContainer, disabled && styles.NextButtonContainerDisabled]}
                disabled={disabled}
                onPress={onSubmit}
              >
                {
                  isLoading
                    ? <ActivityIndicator color={colors.palette.white} />
                    : <CustomText style={styles.NextText}>Log In Securely</CustomText>
                }
              </CustomPressable>
            </View>
          </View>
          <CustomTouchableOpacity style={styles.LoginWithPhoneNumber} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
            <CustomText style={styles.LoginText}>Log in using Phone Number</CustomText>
          </CustomTouchableOpacity>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
              <CustomText style={styles.NotMemberText}>Not a member? <CustomText style={styles.RegisterText}>Register</CustomText></CustomText>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </View>
  )
})
