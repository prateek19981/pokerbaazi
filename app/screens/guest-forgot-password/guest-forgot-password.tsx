import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomSafeAreaView, ScreenHeader, Button, CustomTouchableOpacity } from '@components'
import { Device, validate } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './guest-forgot-password.styles'
import { useTheme } from '@theme'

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
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const { requestOtp } = rootStore.OtpStore
  const [emailUsername, setEmailUsername] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    setIsLoading(true)
    const error = validate(usernamePasswordConstraints, { emailUsername })
    if (error?.emailUsername) {
      setErrorMsgForEmailUsername(error.emailUsername[0])
    } else {
      const otpSent = await requestOtp(SCREEN_ID, { "uuid": emailUsername.toLowerCase() })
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
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Enter Email or Username'} />
      <KeyboardAvoidingView behavior={Device.isIOS ? 'padding' : null} style={styles.KeyboardView}>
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
                disabledStyle={styles.NextButtonContainerDisabled}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
          </CardView>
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
