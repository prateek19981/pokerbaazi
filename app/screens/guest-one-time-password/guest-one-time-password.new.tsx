import React, { useEffect, useState, useCallback } from 'react'
import {
  Clipboard,
  InteractionManager,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput, TouchableOpacity,
  View,
} from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { FlowType, images, MfaType } from '@utils'
import { useStores } from '@models'

import { useGuestOTPHook } from './guest-one-time-password-hook'
import { ActivateLegacyReponse } from '../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'

import { makeStyles } from './guest-one-time-password.new.styles'
import { Device } from '@baazi-games/rn-utils-device'

export interface LoginOneTimePasswordScreenProps {
  route: {
    params: {
      flowType: FlowType
      mfaType: MfaType
      phoneNo: string
      creds: any
      userInfo?: ActivateLegacyReponse,
      inviteCode?: string
    }
  }
}

export const Otp = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { shouldAutoFocus = true, labelStyle = {}, label = '' } = props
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

  useFocusEffect(
    useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        shouldAutoFocus && autoFocus.current.focus()
      })
      return () => task.cancel()
    }, [shouldAutoFocus])
  )

  const _onFocus = () => setFocus(true)

  const _onBlur = () => setFocus(false)

  const handleTouchStart = () => setFlag(true)

  return (
    <View style={styles.NumberView}>
      <View style={styles.HiddenTextInputContainer}>
        <TextInput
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
          <Text style={styles.PasteText}>Paste</Text>
          <View style={styles.ContextText} />
        </CustomTouchableOpacity>
      )}
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => {
            return (
              <View key={index} style={[styles.OutputView, isFocus(index)]}>
                <Text style={styles.OutputText}>{value[index]}</Text>
              </View>
            )
          })}
        </View>
      </View>
      {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
    </View>
  )
}

export const GuestOneTimePasswordNew: React.FunctionComponent<LoginOneTimePasswordScreenProps> = observer(
  ({ route }) => {
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)
    const rootStore = useStores()
    const { removeListenForOTP, otp, setOTP, listenForOtp, isOtpRequesting, otpError } = rootStore.OtpStore
    const [timerValue, setTimerValue] = useState(25)
    const { flowType, mfaType, phoneNo, creds, userInfo, inviteCode = '' } = route.params
    const { submit, resendOtp, isLoading } = useGuestOTPHook(flowType, mfaType, creds, phoneNo, inviteCode, userInfo)

    const navigation = useNavigation()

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
      return () => removeListenForOTP()
    }, [])

    const onResendOtpPress = () => {
      setTimerValue(25)
      resendOtp()
    }

    const handleOnEditPress = () => {
      navigation.goBack()
    }

    return (
      <CustomImageBackground style={styles.Container} source={images['image_welcome_background']} >
        <ScreenHeader title={'OTP verification'} containerStyle={styles.ScreenHeaderContainer} />
        <KeyboardAvoidingView
          behavior={Device.isIOS ? 'padding' : null}
          style={styles.KeyboardView}
        >
          {isLoading ? (
            <LoadProgress visible={true} />
          ) : (
            <ScrollView contentContainerStyle={styles.ContentContainer}>
              <View style={styles.OtpNumberView}>
                <Text style={styles.OTPTitle}>
                  One Time Password (OTP) has been sent to
                </Text>
                <View style={styles.NumberViewContainer}>
                  <Text style={styles.OtpNumberViewText}>{phoneNo}</Text>
                  <TouchableOpacity onPress={handleOnEditPress}>
                    <Text style={styles.EditText}>
                      EDIT
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.OtpContainer}>
                <Otp onSubmit={submit} otp={otp} setOTP={setOTP} />
              </View>
              <View style={styles.MiddleContainer}>
                {timerValue > 0 ? (
                  <>
                    <Text style={styles.NoOtpText}>Request a new OTP in</Text>
                    <View style={styles.TimerView}>
                      <Text style={styles.TimerText}>{timerValue}s</Text>
                    </View>
                  </>
                ) : (
                  <CustomTouchableOpacity onPress={onResendOtpPress}>
                    <Text style={styles.ResendOtpText}>Resend OTP</Text>
                  </CustomTouchableOpacity>
                )}
              </View>
            </ScrollView>
          )}
        </KeyboardAvoidingView>
      </CustomImageBackground>
    )
  },
)
