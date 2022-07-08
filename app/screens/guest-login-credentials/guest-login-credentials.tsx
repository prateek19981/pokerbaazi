import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomSafeAreaView, ScreenHeader, Button, CustomTouchableOpacity } from '@components'
import { Device, TRACK_EVENTS, trackCustomEventFirebase, validate } from '@utils'
import { useStores } from '@models'

import { useLoginCredentials } from './guest-login-credentials-hook'

import { makeStyles } from './guest-login-credentials.styles'
import { useTheme } from '@theme'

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

interface LoginCredentialsProps {
  navigation: any
}

const screenId = 'LoginCredentialsScreen'

export const GuestLoginCredentials: React.FunctionComponent<LoginCredentialsProps> = observer(({ navigation }) => {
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
      trackCustomEventFirebase(TRACK_EVENTS.LOGIN_EMAIL_DETAILS_ENTERED, store.AuthStore,
        {
          clicked_item_text: 'SUBMIT',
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
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Login'}/>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
            <BetterInput
              placeholder={'Username or Email'}
              keyboardType={'email-address'}
              value={emailUsername}
              returnKeyType={'next'}
              descriptiveText="Enter your registered email address or username"
              isError={errorMsgForEmailUsername}
              errorText={errorMsgForEmailUsername}
              onChangeText={handleEmailUsernameChange}
              onSubmitEditing={onSubmit}
              autoFocus={false}
              editable={!isLoading}
            />
            <View style={styles.PasswordWrapper}>
              <BetterInput
                placeholder={'Password'}
                value={password}
                returnKeyType={'done'}
                secureTextEntry={true}
                descriptiveText="Enter your password"
                isError={errorMsgForPassword}
                errorText={errorMsgForPassword}
                onChangeText={handlePasswordChange}
                onSubmitEditing={onSubmit}
                autoFocus={false}
                editable={!isLoading}
                maxLength={CODE_LENGTH.max}
              />
            </View>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title="SUBMIT"
                type="solid"
                raised={true}
                disabled={!emailUsername || !password || isLoading}
                buttonStyle={styles.NextButtonContainer}
                disabledStyle={styles.NextButtonContainerDisabled}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
          </CardView>
          <CustomTouchableOpacity style={styles.LoginWithPhoneNumber} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
            <Text style={styles.LoginText}>Login using phone number</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ContactTextContainer} onPress={() => navigation.navigate('GuestForgotPassword')}>
            <Text style={styles.ContactTextOne}>Forgot Password?</Text>
            <Text style={styles.ContactTextTwo}>Reset</Text>
          </CustomTouchableOpacity>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => navigation.navigate('GuestRegister')}>
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomSafeAreaView>
  )
})
