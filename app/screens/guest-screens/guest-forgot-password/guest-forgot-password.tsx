import React, { useState } from 'react'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ActivityIndicator, Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomKeyboardAvoidingView,
  CustomPressable,
  CustomTextInput,
  CustomTouchableOpacity,
  ScreenHeader
} from '@components'
import { validate } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './guest-forgot-password.styles'
import { ErrorMessage } from '../guest-login-credentials'

const usernamePasswordConstraints = {
  emailUsername: {
    presence: true,
    length: {
      minimum: 2,
      maximum: 50,
      message: '^Invalid email/username length'
    }
  }
}

interface GuestForgotPasswordProps {
  navigation: NativeStackNavigationProp<never>
}

const SCREEN_ID = 'GuestForgotPassword'
const NO_SPACES_REGEX = /^\S*$/

export const GuestForgotPassword: React.FunctionComponent<GuestForgotPasswordProps> = observer(({ navigation }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const [emailUsername, setEmailUsername] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMsgForEmailUsername, setErrorMsgForEmailUsername] = useState('')

  const onSubmit = async (): Promise<void> => {
    Keyboard.dismiss()
    setIsLoading(true)
    const error = validate(usernamePasswordConstraints, { emailUsername })
    if (error?.emailUsername) {
      setErrorMsgForEmailUsername(String(error.emailUsername[0]))
    } else {
      const otpSent = await store.OtpStore.requestOtp(SCREEN_ID, { 'uuid': emailUsername.toLowerCase(), 'send_for': 'reset-pwd' })
      setIsLoading(false)
      if (otpSent) navigation.navigate('GuestResetPassword', { userId: emailUsername.toLowerCase() })
    }
  }

  const handleEmailUsernameChange = (text = ''): void => {
    if (text.match(NO_SPACES_REGEX)) {
      setEmailUsername(text.trim())
      setErrorMsgForEmailUsername('')
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Enter Email or Username'} containerStyle={styles.ScreenHeaderContainer} />
      <CustomKeyboardAvoidingView style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <ErrorMessage errorMessage={errorMsgForEmailUsername} />
          <CustomTextInput
            numberOfLines={1}
            onChangeText={handleEmailUsernameChange}
            onSubmitEditing={onSubmit}
            keyboardType={'email-address'}
            textContentType={'oneTimeCode'}
            value={emailUsername}
            autoCorrect={false}
            returnKeyType={'next'}
            autoFocus={true}
            secureTextEntry={false}
            editable={!isLoading}
            underlineColorAndroid={colors.palette.transparent}
            placeholder={'Username or email address'}
            placeholderTextColor={colors.palette.grey86}
            style={styles.InputTextStyle}
          />
          <CustomFastText style={styles.EmailDescriptive}>An OTP will be sent to your registered email</CustomFastText>
          <View style={styles.LoginButtonWrapperContainer}>
            <CustomPressable
              disabled={!emailUsername || isLoading}
              style={[styles.NextButtonContainer, (!emailUsername || isLoading) && styles.NextButtonContainerDisabled]}
              onPress={onSubmit}
            >
              {
                isLoading
                  ? <ActivityIndicator color={colors.palette.white} />
                  : <CustomFastText style={(!emailUsername || isLoading) ? styles.DisabledTitleStyle : styles.NextText}>Continue</CustomFastText>
              }
            </CustomPressable>
          </View>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
              <CustomFastText style={styles.NotMemberText}>Not a member? <CustomFastText style={[styles.NotMemberText, styles.RegisterText]}>Register</CustomFastText></CustomFastText>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </View>
  )
})
