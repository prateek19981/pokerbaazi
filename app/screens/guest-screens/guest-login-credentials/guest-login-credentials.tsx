import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CustomImageBackground,
  CustomKeyboardAvoidingView,
  CustomPressable,
  CustomText,
  CustomTouchableOpacity,
  ScreenHeader,
} from '@components'
import { images, TRACK_EVENTS, trackCustomEventFirebase, validate } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { useLoginCredentials } from './guest-login-credentials-hook'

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
  const [emailUsername, setEmailUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
  const { isLoading, submitLoginDetails } = useLoginCredentials()

  useEffect(() => {
    (async () => {
      const username = await authDetails.getLastUsername()
      const password = await authDetails.getLastPassword(username)
      setEmailUsername(username || '')
      setPassword(password || '')
    })()
  }, [authDetails])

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

  const handleEmailUsernameChange = (text) => {
    setEmailUsername(text)
    setErrorMsgForEmailUsername('')
  }

  const handlePasswordChange = (text) => {
    setPassword(text)
    errorMsgForPassword.length && setErrorMsgForPassword('')
  }

  const disabled = !emailUsername || !password || isLoading

  return (
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background']} >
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
    </CustomImageBackground>
  )
})
