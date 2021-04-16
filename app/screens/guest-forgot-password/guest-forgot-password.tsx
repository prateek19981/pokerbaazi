import * as React from 'react'
import { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context'

import { styles } from './guest-forgot-password.styles'
import { Device, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, ScreenHeader, useToaster } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import isEmpty from 'lodash/isEmpty'

const CODE_LENGTH = { min: 4, max: 16 }
const BUTTON_ACTIVE_OPACITY = 0.6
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

export interface GuestForgotPasswordProps {
  navigation: any
}

const SCREEN_ID = 'GuestForgotPassword'
const NO_SPACES_REGEX = /^\S*$/

export const GuestForgotPassword: React.FunctionComponent<GuestForgotPasswordProps> = observer(({ navigation }) => {

  const rootStore = useStores()
  useToaster(SCREEN_ID, rootStore.ForgotPasswordStore)
  const { ForgotPasswordStore: { sendOtp } } = rootStore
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
      const otpSent = await sendOtp(SCREEN_ID, { "uuid": emailUsername.toLowerCase() })
      setIsLoading(false)
      if (otpSent) navigation.navigate('GuestResetPassword', { userId: emailUsername.toLowerCase() })
    }
  }

  const handleEmailUsernameChange = (text = '') => {
    if (text.match(NO_SPACES_REGEX)) {
      setEmailUsername(text.trim())
      setErrorMsgForEmailUsername('')
    }
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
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
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              onPress={() => navigation.navigate('GuestRegister')}
            >
              <Text style={styles.NotMemberText}>Not a member?</Text>
              <Text style={styles.RegisterText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
