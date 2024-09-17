import React, { FunctionComponent, memo, useEffect, useState, useRef } from 'react'
import { Keyboard, TextInput, View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { useTheme } from '@theme'

import { CustomPressable, CustomText, CustomTextInput } from '../custom-native-components'
import { OtpViewProps } from './otp-view.props.ts'

import { makeStyles } from './otp-view.styles'

const OTP_LENGTH = 6
const OtpPlaceholder = Array(OTP_LENGTH).fill(0).map((_, index) => index)

const Otp: FunctionComponent<OtpViewProps> = observer((props) => {
  const {
    viewType = 'box',
    isFocused = false,
    onOTPFilled,
    message = '',
    autoFocussed = true,
    isForcedDark = false,
    isEmailOtp
  } = props
  const { colors, isDark } = useTheme()
  const styles = isForcedDark ? makeStyles(colors, isForcedDark) : makeStyles(colors, isDark)

  const store = useStores()

  const { isAppMinimized } = store

  const otp = isEmailOtp ? store.OtpStore.emailOtp : store.OtpStore.otp

  const otpInputRef = useRef<TextInput>(null)
  const [hasFocus, setHasFocus] = useState(false)
  const [errorMsg, setErrorMsg] = useState(message)

  const handleFocusInput = (): void => {
    otpInputRef.current?.blur()
    otpInputRef.current?.focus()
  }

  const onTextChange = (text: string): void => {
    if (/^\d*$/.test(text)) {
      if (isEmailOtp) {
        store.OtpStore.setEmailOTP(text)
      } else {
        store.OtpStore.setOTP(text)
      }
    }
  }

  const onFocus = (): void => {
    setHasFocus(true)
  }

  const onBlur = (): void => {
    setHasFocus(false)
  }

  const onLayout = (): void => {
    if (isFocused && autoFocussed) {
      handleFocusInput()
    }
  }

  const isFocus = (index: number): ViewStyle => {
    const focusedStyle: ViewStyle = { borderColor: isDark ? colors.palette.black : colors.palette.greyBF }
    if (hasFocus && index === otp.length) {
      focusedStyle.borderColor = isDark ? colors.palette.white : colors.palette.blue04
      if (viewType === 'underline') {
        focusedStyle.borderBottomWidth = 1
      } else {
        focusedStyle.borderWidth = 1
      }
    }
    return focusedStyle
  }

  useEffect(() => {
    if (!isFocused && !otp) {
      Keyboard.dismiss()
    }
  }, [otp, isFocused])

  useEffect(() => {
    onOTPFilled?.(otp)
  }, [onOTPFilled, otp])

  useEffect(() => {
    setErrorMsg(message)
  }, [message])

  useEffect(() => {
    if (autoFocussed && isFocused && otpInputRef.current) {
      handleFocusInput()
    }
  }, [isFocused, isAppMinimized, autoFocussed])

  useEffect(() => (): void => {
    if (isEmailOtp) {
      store.OtpStore.setEmailOTP('')
    } else {
      store.OtpStore.setOTP('')
    }
  }, [isEmailOtp, store.OtpStore])

  return (
    <View style={styles.NumberView}>
      <View style={styles.HiddenTextInputContainer} pointerEvents={'none'}>
        <CustomTextInput
          onLayout={onLayout}
          style={styles.TextInput}
          maxLength={6}
          keyboardType={'number-pad'}
          onChangeText={onTextChange}
          onFocus={onFocus}
          onBlur={onBlur}
          textContentType={'oneTimeCode'}
          caretHidden={true}
          value={otp}
          keyboardAppearance={'dark'}
          ref={otpInputRef}
          contextMenuHidden={true}
          selectionColor={colors.palette.black0E}
          selectTextOnFocus={false}
          onTouchStart={handleFocusInput}
          underlineColorAndroid={colors.palette.transparent}
          onSubmitEditing={Keyboard.dismiss}
          pointerEvents={autoFocussed ? 'none' : 'auto'}
        />
      </View>
      <View style={styles.ContainerView}>
        <CustomPressable animated={false} onPress={handleFocusInput} style={styles.TextOutput}>
          {OtpPlaceholder.map((_, index) => (
            <View key={index} style={[viewType === 'underline' ? styles.OutputView : styles.BoxView, isFocus(index)]}>
              <CustomText style={styles.OutputText}>{otp[index]}</CustomText>
            </View>
          ))}
        </CustomPressable>
      </View>
      {errorMsg ? <CustomText style={styles.ErrorText}>{errorMsg}</CustomText> : null}
    </View>
  )
})

export const OtpView = memo(Otp)
