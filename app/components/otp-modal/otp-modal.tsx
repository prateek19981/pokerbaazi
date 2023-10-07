import React, { FunctionComponent, memo, useEffect, useState } from 'react'
import { View } from 'react-native'

import { secureMail, secureMobileNo } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { Button } from '../rn-elements/rn-elements'
import { OtpView } from '../otp-view/otp-view'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import Lock from './assets/lock.svg'

import { ModalOtpProps } from './otp-modal.props'
import { makeStyles } from './otp-modal.styles'

export const OtpModal: FunctionComponent<ModalOtpProps> = memo(props => {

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
    <SwipeModal
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      onModalHide={() => setTimerValue(25)}
      animationDuration={150}
      onModalClosing={onModalClose}
      avoidKeyboard={true}
      keyboardVerticalOffset={64}
      tag={'OTPModal'}
    >
      <View style={styles.Container}>
        <View style={styles.ContainerLock}>
          <Lock height={70} width={70} />
          <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} style={styles.CrossIcon} onPress={onModalClose}/>
        </View>
        <View style={styles.AlertInfoContainer}>
          <CustomText style={styles.OTPText}>Enter OTP</CustomText>
          <CustomText style={styles.EmailMobileText}>
            Sent on {secureMobileNo(phoneNo)}{phoneNo && email && ' & '}{email && (secureMail(email))}
          </CustomText>
          <OtpView isFocused={visible} onOTPFilled={otpReceived} message={message} isOpen={visible}/>
          <View style={styles.OTPTextContainer}>
            {timerValue > 0 ? (
              <View style={styles.TimerContainer}>
                <CustomText style={styles.NoOtpText}>
                  Didn't receive OTP ? Request for a new one in<CustomText style={styles.TimerText}> {timerValue}s</CustomText>
                </CustomText>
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
    </SwipeModal>
  )
})
