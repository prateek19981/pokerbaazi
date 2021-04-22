import React, { FunctionComponent as Component, memo, useEffect, useState } from 'react'
import { Clipboard, InteractionManager, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './otp-modal.styles'
import { colors, Icon } from '@theme'
import { ModalOtpProps } from './otp-modal.props'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import Lock from './assets/lock.svg'
import { Button } from 'react-native-elements'
import { secureMail, secureMobileNo, validate } from '@utils'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'

interface OtpProps {
  isFocused?: boolean
  username?: string
  password?: string
  onOTPFilled?: (value: string) => void
  message?: string
  resetOTP?: boolean
  autoFocussed?: boolean
}

export const Otp: Component<OtpProps> = memo(props => {
  const { isFocused = false, username = '', password = '', onOTPFilled, message = '', resetOTP, autoFocussed = true } = props
  const rootStore = useStores()
  const autoFocus = React.useRef(null)
  const [flag, setFlag] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const setFocus = gotFocus => {
    setHasFocus(gotFocus)
  }
  const [input, setInput] = useState('')
  const [value, setValue] = useState('')
  const [errorMsg, setErrorMsg] = useState(message)

  useEffect(() => {
    setErrorMsg(message)
  }, [message])

  useEffect(() => {
    setValue('')
    setInput('')
    onOTPFilled('')
  }, [resetOTP])

  const isFocus = index => {
    return hasFocus && index === input.length
      ? { borderColor: colors.palette.blue04, borderBottomWidth: 1 }
      : { borderBottomWidth: 1, borderColor: colors.palette.greyBF }
  }

  const changeText = value => {
    flag && setFlag(false)
    if (/^\d*$/.test(value)) {
      setValue(value)
      setInput(value.split(''))
      onOTPFilled(value)
    }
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

  useEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        if (!autoFocussed) return
        if (isFocused) {
          autoFocus.current.focus()
        } else {
          setInput('')
          setValue('')
          Keyboard.dismiss()
        }
      })

      return () => task.cancel()
    }, [isFocused]),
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
          selectionColor={colors.palette.black0E}
          selectTextOnFocus={false}
          onTouchStart={handleTouchStart}
          underlineColorAndroid={colors.palette.transparent}
          onSubmitEditing={Keyboard.dismiss}
        />
      </View>
      {/* {flag && ( */}
      {/*  <TouchableOpacity onPress={copyClipboard} style={styles.ContextClickableView}> */}
      {/*    <Text style={styles.PasteText}>Paste</Text> */}
      {/*    <View style={styles.ContextText}/> */}
      {/*  </TouchableOpacity> */}
      {/* )} */}
      <View style={styles.ContainerView}>
        <View style={styles.TextOutput}>
          {[1, 2, 3, 4, 5, 6].map((elem, index) => {
            return (
              <View key={index} style={[(autoFocussed ? styles.OutputView : styles.BoxView), isFocus(index)]}>
                <Text style={styles.OutputText}>{input[index]}</Text>
              </View>
            )
          })}
        </View>
      </View>
      {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
    </View>
  )
})

export const OtpModal: Component<ModalOtpProps> = memo(props => {
  const { enabled, phoneNo = '99XXXXXX18', email = 'raxxxxxx@gmail.com', onOTPSubmit, onResend, isIncorrectOtp, onClose = () => {} } = props
  const [timerValue, setTimerValue] = useState(25)
  const [isLoading, setIsloading] = useState<boolean>(false)
  const [visible, setVisible] = useState(enabled)
  const [otp, setOTP] = useState('')
  const [message, setMessage] = useState('')
  const [resetOTP, setResetOTP] = useState(false)

  let timerInterval
  useEffect(() => {
    if (timerValue > 0 && visible) {
      timerInterval = setTimeout(() => {
        setTimerValue(timerValue - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValue, visible])

  useEffect(() => {
    if (enabled) {
      setOTP('')
    }
    setVisible(enabled)
  }, [enabled])

  useEffect(() => {
    if (isIncorrectOtp) {
      setMessage('Incorrect OTP!')
    }
  }, [isIncorrectOtp])

  const onSubmit = () => {
    if (otp.length !== 6) {
      setMessage('Please enter correct otp value')
      return
    }
    timerInterval && clearTimeout(timerInterval)
    onOTPSubmit(otp)
    setMessage('')
  }

  const otpReceived = (otp) => {
    setOTP(otp)
    setMessage('')
  }

  const onResendAction = () => {
    onResend()
    setTimerValue(25)
  }

  const onModalClose = () => {
    setMessage('')
    onClose()
    setResetOTP(prevState => !prevState)
  }

  return (
    <SwipeModal
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      onModalHide={() => setTimerValue(25)}
      animationDuration={150}
      // onBackdropPress={onModalClose}
      onModalClosing={onModalClose}
      avoidKeyboard={true}
      keyboardVerticalOffset={64}
    >
      <View style={styles.Container}>
        <View style={styles.ContainerLock}>
          <Lock height={70} width={70} />
          <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} style={styles.CrossIcon} onPress={onModalClose}/>
        </View>
        <View style={styles.AlertInfoContainer}>
          <Text style={styles.OTPText}>Enter OTP</Text>
          <Text style={styles.EmailMobileText}>
            Sent on {secureMobileNo(phoneNo)}{phoneNo && email && ' & '}{email && (secureMail(email))}
          </Text>
          <Otp isFocused={visible} onOTPFilled = {otpReceived} message={message} resetOTP={resetOTP}/>
          <View style={styles.OTPTextContainer}>
            {timerValue > 0 ? (
              <>
                <Text style={styles.NoOtpText}>Didn't receive OTP ? Request for a new one in </Text>
                <View style={styles.TimerView}>
                  <Text style={styles.TimerText}>{timerValue} Seconds.</Text>
                </View>
              </>
            ) : (
              <TouchableOpacity activeOpacity={0.6} onPress={onResendAction}>
                <Text style={styles.ResendOtpText}>RESEND OTP</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.ContainerSubmitButton}>
            <Button
              title="SUBMIT"
              type="solid"
              raised={true}
              disabled={isLoading}
              buttonStyle={styles.ContainerButton}
              titleStyle={styles.ButtonText}
              onPress={onSubmit}
              loading={isLoading}
            />
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
