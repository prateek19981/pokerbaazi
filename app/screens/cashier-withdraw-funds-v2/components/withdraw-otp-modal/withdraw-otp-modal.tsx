import React, { FunctionComponent, memo, useEffect, useState } from 'react'
import { View } from 'react-native'

import { secureMail, secureMobileNo } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'

import { ModalOtpProps } from './withdraw-otp-modal.props'
import { makeStyles } from './withdraw-otp-modal.styles'
import { Button, CustomText, CustomTouchableOpacity, Icon, OtpView } from '@components'

export const WithdrawOtpModal: FunctionComponent<ModalOtpProps> = memo(props => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { enabled, phoneNo = '', email = '', onOTPSubmit, onResend, isIncorrectOtp, onClose = () => {}, isLoading = false } = props

  const store = useStores()

  const [timerValue, setTimerValue] = useState(25)
  const [visible, setVisible] = useState(enabled)
  const [otp, setOTP] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    return () => store.OtpStore.stopListeningForOTP()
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
    store.OtpStore.stopListeningForOTP()
    store.OtpStore.setOTP('')
    timerInterval && clearTimeout(timerInterval)
    setMessage('')
    onClose()
  }

  return (
    <View style={styles.Container}>
      <View style={styles.AlertInfoContainer}>
        <CustomText style={styles.OTPText}>Enter OTP</CustomText>
        <CustomText style={styles.EmailMobileText}>
          OTP has been sent on {secureMobileNo(phoneNo)}{phoneNo && email && ' & '}{email && (secureMail(email))}
        </CustomText>
        <OtpView isFocused={visible} onOTPFilled={otpReceived} message={message} isOpen={visible}/>
        <View style={styles.OTPTextContainer}>
          {timerValue > 0 ? (
            <View style={styles.TimerContainer}>
              <CustomText style={styles.NoOtpText}>Didn't receive OTP ? Request for a new one in</CustomText>
              <CustomText style={styles.TimerText}> {timerValue} Seconds.</CustomText>
            </View>
          ) : (
            <CustomTouchableOpacity onPress={onResendAction}>
              <CustomText style={styles.ResendOtpText}>RESEND OTP</CustomText>
            </CustomTouchableOpacity>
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
  )
})
