import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  ScreenHeader,
  Button,
  CustomTouchableOpacity,
  CustomImageBackground,
} from '@components'
import { Device, images, validate } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './guest-forgot-password.new.styles'
import { useTheme } from '@theme'
import LinearGradient from 'react-native-linear-gradient'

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

export const GuestForgotPasswordNew: React.FunctionComponent<GuestForgotPasswordProps> = observer(({ navigation }) => {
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
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background_new']} >
      <ScreenHeader title={'Enter email or username'} containerStyle={{ backgroundColor: 'transparent' }} />
      <KeyboardAvoidingView behavior={Device.isIOS ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.CardWrapper}>
            <View style={styles.InputWrapper}>
              <BetterInput
                placeholderInsideTextInput={'Enter username or email'}
                keyboardType={'email-address'}
                value={emailUsername}
                returnKeyType={'next'}
                isError={errorMsgForEmailUsername}
                errorText={errorMsgForEmailUsername}
                onChangeText={handleEmailUsernameChange}
                onSubmitEditing={onSubmit}
                autoFocus={false}
                editable={!isLoading}
                isUnderline={false}
              />
            </View>
            <Text style={styles.EmailDescriptive}>
              An OTP will be sent to your registered email id
            </Text>
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title='Continue'
                type='solid'
                raised={true}
                disabled={!emailUsername || isLoading}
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
              />
            </View>
          </View>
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
