import React, { useEffect, useState } from 'react'
import { InteractionManager, ScrollView, View } from 'react-native'
import Clipboard from '@react-native-community/clipboard'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImageBackground,
  CustomKeyboardAvoidingView,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { useTheme } from '@theme'
import { FlowType, images, MfaType } from '@utils'
import { useStores } from '@models'

import { useGuestOTPHook } from './guest-one-time-password-hook'
import { ActivateLegacyReponse } from '../../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'

import { makeStyles } from './guest-one-time-password.styles'

interface LoginOneTimePasswordScreenProps {
  route: {
    params: {
      flowType: FlowType
      mfaType: MfaType
      phoneNo: string
      creds: any
      userInfo?: ActivateLegacyReponse
      inviteCode?: string
      emailSent?: false
    }
  }
}

export const Otp = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { shouldAutoFocus = true } = props
  const autoFocus = React.useRef(null)
  const [flag, setFlag] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = (gotFocus) => {
    setHasFocus(gotFocus)
  }
  const [value, setValue] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const changeText = (value) => {
    flag && setFlag(false)
    if (/^\d*$/.test(value)) {
      setValue(value)
      props.onChange && props.onChange(value)
      if (value.length === 6) {
        props.onSubmit && props.onSubmit(value)
      }
    }
    setErrorMsg('')
  }

  const handleFocusInput = () => {
    shouldAutoFocus && autoFocus.current?.blur()
    shouldAutoFocus && autoFocus.current?.focus()
  }

  useEffect(() => {
    return () => props.setOTP('')
  }, [])

  useEffect(() => {
    props.otp && changeText(props.otp)
  }, [props.otp])

  const isFocus = (index) => {
    return hasFocus && index === value.length
      ? { borderColor: colors.palette.white, borderBottomWidth: 1 }
      : { borderBottomWidth: 1, borderColor: colors.palette.black15 }
  }

  const copyClipboard = async () => {
    const clipboardContent = await Clipboard.getString()
    let trimmedClipboardContent = clipboardContent.trim()

    if (trimmedClipboardContent.length === 0) {
      setFlag(false)
    }

    for (let i = 0; i < 6; i++) {
      if (trimmedClipboardContent[i] === 'e') {
        trimmedClipboardContent = ''
        setFlag(false)
        break
      }
    }
    trimmedClipboardContent.length !== 0 && changeText(trimmedClipboardContent.substring(0, 6))

    setFlag(false)
  }

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      handleFocusInput()
    })
  }, [shouldAutoFocus])

  const _onFocus = () => setFocus(true)

  const _onBlur = () => setFocus(false)

  const handleTouchStart = () => setFlag(true)

  const onLayout = () => {
    shouldAutoFocus && handleFocusInput()
  }

  return (
    <View style={styles.NumberView}>
      <View style={styles.HiddenTextInputContainer}>
        <CustomTextInput
          onLayout={onLayout}
          selection={{ start: value.length, end: value.length }}
          style={styles.TextInput}
          maxLength={6}
          keyboardType="number-pad"
          onChangeText={changeText}
          onFocus={_onFocus}
          onBlur={_onBlur}
          textContentType="oneTimeCode"
          caretHidden={true}
          value={value}
          keyboardAppearance="dark"
          ref={autoFocus}
          contextMenuHidden={true}
          selectionColor={colors.palette.white}
          selectTextOnFocus={false}
          onTouchStart={handleTouchStart}
          underlineColorAndroid="transparent"
        />
      </View>
      {flag && (
        <CustomTouchableOpacity onPress={copyClipboard} style={styles.ContextClickableView}>
          <CustomText style={styles.PasteText}>Paste</CustomText>
          <View style={styles.ContextText} />
        </CustomTouchableOpacity>
      )}
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => {
            return (
              <View key={index} style={[styles.OutputView, isFocus(index)]}>
                <CustomText style={styles.OutputText}>{value[index]}</CustomText>
              </View>
            )
          })}
        </View>
      </View>
      {errorMsg !== '' && <CustomText style={styles.ErrorText}>{errorMsg}</CustomText>}
    </View>
  )
}

export const GuestOneTimePassword: React.FunctionComponent<LoginOneTimePasswordScreenProps> = observer(({ route }) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { flowType, mfaType, phoneNo, creds, userInfo, inviteCode = '', emailSent = false } = route.params
  const { submit, resendOtp, isLoading } = useGuestOTPHook(flowType, mfaType, creds, phoneNo, inviteCode, userInfo)

  const { otp } = store.OtpStore
  const [timerValue, setTimerValue] = useState(25)

  useEffect(() => {
    let timerInterval
    if (timerValue > 0) {
      timerInterval = setTimeout(() => {
        setTimerValue(timerValue - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValue])

  useEffect(() => {
    return () => store.OtpStore.stopListeningForOTP()
  }, [])

  const onResendOtpPress = () => {
    setTimerValue(25)
    resendOtp()
  }

  const handleOnEditPress = () => {
    navigation.goBack()
  }

  return (
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background']}>
      <ScreenHeader title={'OTP verification'} containerStyle={styles.ScreenHeaderContainer} />
      <CustomKeyboardAvoidingView style={styles.KeyboardView}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <ScrollView contentContainerStyle={styles.ContentContainer}>
            <View style={styles.OtpNumberView}>
              <CustomText style={styles.OTPTitle}>One Time Password (OTP) has been sent to</CustomText>
              <View style={styles.NumberViewContainer}>
                <CustomText style={styles.OtpNumberViewText}>{phoneNo}</CustomText>
                <CustomText style={styles.OTPTitle}>{emailSent ? ' and your registered email address' : ''}</CustomText>
                {
                  !emailSent && <CustomTouchableOpacity onPress={handleOnEditPress}>
                    <CustomText style={styles.EditText}>Edit Number</CustomText>
                  </CustomTouchableOpacity>
                }
              </View>
              {
                emailSent && <CustomTouchableOpacity onPress={handleOnEditPress}>
                  <CustomText style={styles.EditText}>Edit Number</CustomText>
                </CustomTouchableOpacity>
              }
            </View>
            <View style={styles.OtpContainer}>
              <Otp onSubmit={submit} otp={otp} setOTP={store.OtpStore.setOTP} />
            </View>
            <View style={styles.MiddleContainer}>
              {timerValue > 0 ? (
                <>
                  <CustomText style={styles.NoOtpText}>Request a new OTP in</CustomText>
                  <View style={styles.TimerView}>
                    <CustomText style={styles.TimerText}>{timerValue}s</CustomText>
                  </View>
                </>
              ) : (
                <CustomTouchableOpacity onPress={onResendOtpPress}>
                  <CustomText style={styles.ResendOtpText}>Resend OTP</CustomText>
                </CustomTouchableOpacity>
              )}
            </View>
          </ScrollView>
        )}
      </CustomKeyboardAvoidingView>
    </CustomImageBackground>
  )
})
