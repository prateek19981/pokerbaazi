import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import isEmpty from 'lodash/isEmpty'

import {
  BetterInput,
  ScreenHeader,
  Button,
  CustomImage,
  CustomTouchableOpacity,
} from '@components'
import { images, validate } from '@utils'
import { useStores } from '@models'

import { styles } from './poker-school-guest-forgot-password.styles'

const usernamePasswordConstraints = {
  emailUsername: {
    presence: true,
    length: {
      minimum: 2,
      maximum: 50,
      message: '^Invalid email/username length',
    },
  },
}

export interface PokerSchoolGuestForgotPasswordProps {
  navigation: any
}

const SCREEN_ID = 'GuestForgotPassword'
const NO_SPACES_REGEX = /^\S*$/

export const PokerSchoolGuestForgotPassword: React.FunctionComponent<PokerSchoolGuestForgotPasswordProps> = observer(({ navigation }) => {

  const rootStore = useStores()
  const { requestOtp } = rootStore.OtpStore
  const [emailUsername, setEmailUsername] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    setIsLoading(true)
    const error = validate(usernamePasswordConstraints, { emailUsername })
    if (!isEmpty(error)) {
      if (error.emailUsername) {
        setErrorMsgForEmailUsername(error.emailUsername[0])
      }
    } else {
      const otpSent = await requestOtp(SCREEN_ID, { 'uuid': emailUsername.toLowerCase() })
      setIsLoading(false)
      if (otpSent) navigation.navigate('PokerSchoolGuestResetPassword', { userId: emailUsername.toLowerCase() })
    }
  }

  const handleEmailUsernameChange = (text = '') => {
    if (text.match(NO_SPACES_REGEX)) {
      setEmailUsername(text.trim())
      setErrorMsgForEmailUsername('')
    }
  }

  // edges={Device.isIOS ? ['bottom'] : []}
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Forgot password'} />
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
                descriptiveText='An OTP will be sent to your registered email id'
                isError={errorMsgForEmailUsername}
                errorText={errorMsgForEmailUsername}
                onChangeText={handleEmailUsernameChange}
                onSubmitEditing={onSubmit}
                autoFocus={false}
                editable={!isLoading}
              />
              <View style={styles.NextButtonContainer}>
                <Button
                  title='CONTINUE'
                  type='solid'
                  raised={true}
                  disabled={!emailUsername || isLoading}
                  buttonStyle={styles.NextButton}
                  titleStyle={styles.NextText}
                  onPress={onSubmit}
                  loading={isLoading}
                />
              </View>
            </View>
            <View style={styles.RegisterContainer}>
              <CustomTouchableOpacity
                hitSlop={styles.RegisterBtnHitSlop}
                onPress={() => navigation.navigate('PokerSchoolGuestRegister')}
              >
                <Text style={styles.NotMemberText}>Not a member?</Text>
                <Text style={styles.RegisterText}>Register</Text>
              </CustomTouchableOpacity>
            </View>
          </View>
          <CustomImage resizeMode={'contain'}
            style={styles.TopLeftBGImage}
            source={images['poker-school-heart-image']} />
          <CustomImage resizeMode={'contain'}
            style={styles.BottomRightBGImage}
            source={images['poker-school-coin-card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
