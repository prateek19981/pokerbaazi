import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, ScrollView, View, TextInput } from 'react-native'
import Clipboard from '@react-native-clipboard/clipboard'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomKeyboardAvoidingView,
  CustomTextInput,
  CustomTouchableOpacity, CustomView,
  LoadProgress,
  ScreenHeader
} from '@components'
import { useTheme } from '@theme'
import { FlowType, MfaType } from '@utils'
import { useStores } from '@models'

import { useGuestOTPHook } from './guest-one-time-password-hook'
import { ActivateLegacyReponse } from '../../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'

import { makeStyles } from './guest-one-time-password.styles'
import { translate } from '@translate'

interface LoginOneTimePasswordScreenProps {
  route: {
    params: {
      flowType: FlowType
      mfaType: MfaType
      phoneNo: string
      creds: Record<string, string>
      userInfo?: ActivateLegacyReponse
      inviteCode?: string
      emailSent?: false
    }
  }
}

interface OtpProps {
  shouldAutoFocus?: boolean
  onChange?: (value: string) => void
  onSubmit?: (value: string) => void
  setOTP?: (value: string) => void
  otp?: string
}

export const Otp = (props: OtpProps): React.ReactElement => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { shouldAutoFocus = true } = props
  const autoFocus = React.useRef<TextInput>(null)
  const [flag, setFlag] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = (gotFocus: boolean | ((prevState: boolean) => boolean)): void => {
    setHasFocus(gotFocus)
  }
  const [value, setValue] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const changeText = useCallback((enteredOtp: string): void => {
    flag && setFlag(false)
    if (/^\d*$/.test(enteredOtp)) {
      setValue(enteredOtp)
      props.onChange && props.onChange(enteredOtp)
      if (enteredOtp.length === 6) {
        props.onSubmit && props.onSubmit(enteredOtp)
      }
    }
    setErrorMsg('')
  }, [flag, props])

  const handleFocusInput = useCallback((): void => {
    shouldAutoFocus && autoFocus.current?.blur()
    shouldAutoFocus && autoFocus.current?.focus()
  }, [shouldAutoFocus])

  useEffect(() => (): void => props?.setOTP?.(''), [props])

  useEffect((): void => {
    props.otp && changeText(props.otp)
  }, [changeText, props.otp])

  const isFocus = (index: number): { borderColor: string } => hasFocus && index === value.length ? { borderColor: colors.palette.blue04 } : { borderColor: colors.palette.greyE6 }

  const copyClipboard = async (): Promise<void> => {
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
  }, [handleFocusInput, shouldAutoFocus])

  const _onFocus = (): void => setFocus(true)

  const _onBlur = (): void => setFocus(false)

  const handleTouchStart = (): void => setFlag(true)

  const onLayout = (): void => {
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
          <CustomFastText style={styles.PasteText}>Paste</CustomFastText>
          <View style={styles.ContextText} />
        </CustomTouchableOpacity>
      )}
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((_, index) => (
            <View key={index} style={[styles.OutputView, isFocus(index)]}>
              <CustomFastText style={styles.OutputText}>{value[index]}</CustomFastText>
            </View>
          ))}
        </View>
      </View>
      {errorMsg !== '' && <CustomFastText style={styles.ErrorText}>{errorMsg}</CustomFastText>}
    </View>
  )
}

export const GuestOneTimePassword: React.FunctionComponent<LoginOneTimePasswordScreenProps> = observer(({ route }) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { flowType, mfaType, phoneNo, creds, userInfo, inviteCode = '', emailSent = false } = route.params
  const { submit, resendOtp, isLoading } = useGuestOTPHook(flowType, mfaType, creds, phoneNo, inviteCode, userInfo)

  const { otp } = store.OtpStore
  const [timerValue, setTimerValue] = useState(25)
  const savedTimeOnAppMinimize = useRef(0)

  const timerIntervalRef = useRef<number | null>(null) // Use useRef to store timerInterval

  /**
   * This is to ensure that the 25 Seconds OTP Timer keeps running even if the app goes in the background
   */

  useEffect(() => {
    if (store.isAppMinimized) {
      savedTimeOnAppMinimize.current = Date.now()
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    } else {
      if (savedTimeOnAppMinimize.current) {
        const elapsedTime = Date.now() - savedTimeOnAppMinimize.current
        const updatedTimerValue = Math.max(0, timerValue - Math.floor(elapsedTime / 1000))
        setTimerValue(updatedTimerValue) // Updating timerValue with remaining time
        savedTimeOnAppMinimize.current = 0 // Reset the value
      }
    }
  }, [store.isAppMinimized, timerValue])

  useEffect(() => {
    if (timerValue > 0 && !store.isAppMinimized) {
      timerIntervalRef.current = setInterval(() => {
        setTimerValue(prevState => Math.max(prevState - 1, 0))
      }, 1000) as unknown as number
    } else {
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    }

    return (): void => {
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }, [timerValue, store.isAppMinimized])

  useEffect(() => (): void => store.OtpStore.stopListeningForOTP(), [store.OtpStore])

  const onResendOtpPress = (): void => {
    setTimerValue(25)
    store.OtpStore.startListeningForOTP()
    resendOtp()
  }

  const handleOnEditPress = (): void => {
    navigation.goBack()
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'OTP verification'} containerStyle={styles.ScreenHeaderContainer} />
      <CustomKeyboardAvoidingView style={styles.KeyboardView}>
        {isLoading
          ? (
            <LoadProgress visible={true} />
          )
          : (
            <ScrollView contentContainerStyle={styles.ContentContainer}>
              <View style={styles.OtpNumberView}>
                <CustomFastText style={styles.OTPTitle}>One Time Password (OTP) has been sent to</CustomFastText>
                <View style={styles.NumberViewContainer}>
                  <CustomFastText style={styles.OtpNumberViewText}>{phoneNo}</CustomFastText>
                  <CustomFastText style={styles.OTPTitle}>{emailSent ? ' and your registered email address' : ''}</CustomFastText>
                  {
                    !emailSent && <CustomTouchableOpacity onPress={handleOnEditPress}>
                      <CustomFastText style={styles.EditText}>Edit Number</CustomFastText>
                    </CustomTouchableOpacity>
                  }
                </View>
                {
                  emailSent && <CustomTouchableOpacity onPress={handleOnEditPress}>
                    <CustomFastText style={styles.EditText}>Edit Number</CustomFastText>
                  </CustomTouchableOpacity>
                }
              </View>
              <View style={styles.OtpContainer}>
                <Otp onSubmit={submit} otp={otp} setOTP={store.OtpStore.setOTP} />
              </View>
              <View style={styles.MiddleContainer}>
                {timerValue > 0
                  ? (
                    <CustomView style={styles.TimerContainer}>
                      <CustomFastText style={styles.NoOtpText}>{translate('accountApi.requestNewOTP')}</CustomFastText>
                      <CustomFastText style={styles.TimerText}>{`${timerValue}s`}</CustomFastText>
                    </CustomView>
                  )
                  : (
                    <CustomTouchableOpacity onPress={onResendOtpPress}>
                      <CustomFastText style={styles.ResendOtpText}>Resend OTP</CustomFastText>
                    </CustomTouchableOpacity>
                  )}
              </View>
            </ScrollView>
          )}
      </CustomKeyboardAvoidingView>
    </View>
  )
})
