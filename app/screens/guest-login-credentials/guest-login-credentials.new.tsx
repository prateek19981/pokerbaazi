import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  ScreenHeader,
  Button,
  CustomTouchableOpacity,
  CustomImageBackground, CustomImage,
} from '@components'
import { images, TRACK_EVENTS, trackCustomEvent, validate } from '@utils'
import { useStores } from '@models'

import { useLoginCredentials } from './guest-login-credentials-hook'

import { makeStyles } from './guest-login-credentials.new.styles'
import { useTheme } from '@theme'
import LinearGradient from 'react-native-linear-gradient'

const CODE_LENGTH = { min: 4, max: 28 }
const usernamePasswordConstraints = {
  emailUsername: {
    presence: true,
    length: {
      minimum: 2,
      maximum: 60,
      message: '^Invalid email/username length',
    },
  },
  password: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: `^Your password must between ${CODE_LENGTH.min} to ${CODE_LENGTH.max} characters`,
    },
  },
}

export interface LoginCredentialsProps {
  navigation: any
}

const screenId = 'LoginCredentialsScreen'

export const GuestLoginCredentialsNew: React.FunctionComponent<LoginCredentialsProps> = observer(({ navigation }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const authDetails = store.AuthStore
  const { addListenForOTP } = store.OtpStore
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
      addListenForOTP()
      submitLoginDetails(emailUsername, password)
      trackCustomEvent(TRACK_EVENTS.LOGIN_EMAIL_DETAILS_ENTERED, store.AuthStore,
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

  return (
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background_new']} >
      <ScreenHeader title={'Log in'} containerStyle={{ backgroundColor: 'transparent' }} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View>
            <View style={[styles.PasswordWrapper, { marginTop: 34 }]}>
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
              />
            </View>
            <View style={styles.PasswordWrapper}>
              <BetterInput
                placeholderInsideTextInput={'Enter password'}
                value={password}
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
              />
            </View>
            <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={() => navigation.navigate('GuestForgotPassword')}>
              <Text style={styles.ContactTextOne}>Forgot Password?</Text>
              <Text style={styles.ContactTextTwo}>RESET</Text>
            </CustomTouchableOpacity>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title="Log in Securely"
                type="solid"
                raised={true}
                disabled={!emailUsername || !password || isLoading}
                buttonStyle={styles.NextButtonContainer}
                disabledStyle={styles.NextButtonContainerDisabled}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading}
                ViewComponent={LinearGradient}
                linearGradientProps={{
                  colors: [colors.palette.green2FC, colors.palette.green44A],
                  start: { x: 0.5, y: 0 },
                  end: { x: 0.5, y: 1 },
                }}
                disabledTitleStyle={styles.DisabledTitleStyle}
                icon={ <CustomImage source = { images['secure_check']} style={styles.SubmitIcon} /> }
              />
            </View>
          </View>
          <CustomTouchableOpacity style={styles.LoginWithPhoneNumber} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
            <Text style={styles.LoginText}>Log in using Phone Number</Text>
          </CustomTouchableOpacity>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
              <Text style={styles.NotMemberText}>Not a member? <Text style={styles.RegisterText}>Register</Text></Text>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomImageBackground>
  )
})
