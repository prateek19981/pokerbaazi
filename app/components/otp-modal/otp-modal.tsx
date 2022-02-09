import React, { FunctionComponent, memo, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { secureMail, secureMobileNo } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { config } from '@config'

import { SwipeModal } from '../swipe-modal/swipe-modal'
import { Button } from '../rn-elements/rn-elements'

import Lock from './assets/lock.svg'

import { ModalOtpProps } from './otp-modal.props'
import { makeStyles } from './otp-modal.styles'
import { OtpView } from '../otp-view/otp-view'

export const OtpModal: FunctionComponent<ModalOtpProps> = memo(props => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { enabled, phoneNo = '99XXXXXX18', email = 'raxxxxxx@gmail.com', onOTPSubmit, onResend, isIncorrectOtp, onClose = () => {}, isLoading = false } = props

  const store = useStores()

  const [timerValue, setTimerValue] = useState(25)
  const [visible, setVisible] = useState(enabled)
  const [otp, setOTP] = useState('')
  const [message, setMessage] = useState('')
  const [resetOTP, setResetOTP] = useState(false)

  useEffect(() => {
    return () => store.OtpStore.removeListenForOTP()
  }, [])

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
    store.OtpStore.removeListenForOTP()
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
          <OtpView isFocused={visible} onOTPFilled={otpReceived} message={message} resetOTP={resetOTP} isOpen={visible}/>
          <View style={styles.OTPTextContainer}>
            {timerValue > 0 ? (
              <View style={styles.TimerContainer}>
                <Text style={styles.NoOtpText}>Didn't receive OTP ? Request for a new one in</Text>
                <Text style={styles.TimerText}> {timerValue} Seconds.</Text>
              </View>
            ) : (
              <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onResendAction}>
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
