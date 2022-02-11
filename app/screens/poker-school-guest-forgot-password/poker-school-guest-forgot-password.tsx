import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import isEmpty from 'lodash/isEmpty'

import { BetterInput, CardView, CustomSafeAreaView, ScreenHeader, Button } from '@components'
import { Device, validate } from '@utils'
import { useStores } from '@models'

import { styles } from './guest-forgot-password.styles'
import { config } from '@config'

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
      const otpSent = await requestOtp(SCREEN_ID, { "uuid": emailUsername.toLowerCase() })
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

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Enter Email or Username'} />
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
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
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title='CONTINUE'
                type='solid'
                raised={true}
                disabled={!emailUsername || isLoading}
                buttonStyle={styles.NextButtonContainer}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
          </CardView>
          <View style={styles.RegisterContainer}>
            <TouchableOpacity
              hitSlop={styles.RegisterBtnHitSlop}
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              onPress={() => navigation.navigate('PokerSchoolGuestRegister')}
            >
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomSafeAreaView>
  )
})
