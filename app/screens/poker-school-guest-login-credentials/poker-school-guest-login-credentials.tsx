import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import isEmpty from 'lodash/isEmpty'

import { BetterInput, CustomSafeAreaView, ScreenHeader, Button, CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images, TRACK_EVENTS, trackCustomEvent, validate } from '@utils'
import { useStores } from '@models'

import { useLoginCredentials } from '../guest-login-credentials/guest-login-credentials-hook'

import { styles } from './poker-school-guest-login-credentials.styles'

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

export interface PokerSchoolLoginCredentialsProps {
  navigation: any
}

const screenId = 'LoginCredentialsScreen'

export const PokerSchoolGuestLoginCredentials: React.FunctionComponent<PokerSchoolLoginCredentialsProps> = observer(({ navigation }) => {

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
    if (!isEmpty(error)) {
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

  // edges={Device.isIOS ? ['bottom'] : []}
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Login'}/>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardContainer}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ScreenContainer}>
            <View style={styles.PokerSchoolLogoTextContainer}>
              <CustomImage style={styles.PokerSchoolLogo} source={images['poker-school-logo']} />
              <View style={styles.PokerSchoolTextContainer}>
                <Text style={styles.PokerSchoolText}>Poker School:</Text>
                <Text style={styles.PokerSchoolSubText}>Learn the game on the go!</Text>
              </View>
            </View>
            <Text style={styles.WelcomeText}>Welcome back, Let’s get back to learning</Text>
            <View style={styles.InputContainer}>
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
              <View style={styles.PasswordInputContainer}>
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
              <View style={styles.SubmitButtonContainer}>
                <Button
                  title="SUBMIT"
                  type="solid"
                  raised={true}
                  disabled={!emailUsername || !password || isLoading}
                  buttonStyle={styles.SubmitButton}
                  titleStyle={styles.SubmitText}
                  onPress={onSubmit}
                  loading={isLoading}
                />
              </View>
            </View>
            <CustomTouchableOpacity
              style={styles.PhoneNumberNavigation}
              onPress={() => navigation.navigate('PokerSchoolGuestLoginMobileNumber')}>
              <Text style={styles.PhoneNumberText}>Login using phone number</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.ForgotPasswordNavigation}
              onPress={() => navigation.navigate('PokerSchoolGuestForgotPassword')}
            >
              <Text style={styles.ForgotPasswordText}>Forgot Password?</Text>
              <Text style={styles.ResetText}>Reset</Text>
            </CustomTouchableOpacity>
            <View style={styles.RegisterNavigation}>
              <CustomTouchableOpacity
                hitSlop={styles.RegisterHitSlop}
                onPress={() => navigation.navigate('PokerSchoolGuestRegister')}
              >
                <Text style={styles.NotMemberText}>Not a member?</Text>
                <Text style={styles.RegisterText}>Register</Text>
              </CustomTouchableOpacity>
            </View>
          </View>
          <CustomImage resizeMode={'contain'} style={styles.TopLeftBGImage} source={images['poker-school-heart-image']} />
          <CustomImage resizeMode={'contain'} style={styles.BottomRightBGImage} source={images['poker-school-coin-card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
