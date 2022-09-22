import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, ScreenHeader, Button, CustomTouchableOpacity, CustomImageBackground, CustomText } from '@components'
import { Device, images, validate } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './poker-school-guest-forgot-password.styles'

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

interface GuestForgotPasswordProps {
  navigation: any
}

const SCREEN_ID = 'PokerSchoolGuestForgotPassword'
const NO_SPACES_REGEX = /^\S*$/

export const PokerSchoolGuestForgotPassword: React.FunctionComponent<GuestForgotPasswordProps> = observer(({ navigation }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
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
      const otpSent = await store.OtpStore.requestOtp(SCREEN_ID, { "uuid": emailUsername.toLowerCase() })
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
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background']} >
      <ScreenHeader title={'Enter Email or Username'} containerStyle={styles.ScreenHeaderContainer} />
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
                style={styles.InputStyle}
              />
            </View>
            <CustomText style={styles.EmailDescriptive}>An OTP will be sent to your registered email</CustomText>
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
                disabledTitleStyle={styles.DisabledTitleStyle}
              />
            </View>
          </View>
          <View style={styles.RegisterContainer}>
            <CustomTouchableOpacity hitSlop={styles.RegisterBtnHitSlop} onPress={() => navigation.navigate('PokerSchoolGuestLoginMobileNumber')}>
              <CustomText style={styles.NotMemberText}>Not a member? <CustomText style={styles.RegisterText}>Register</CustomText></CustomText>
            </CustomTouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomImageBackground>
  )
})
