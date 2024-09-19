import React, { FunctionComponent, useEffect, useRef, useState } from 'react'

import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { secureMail, secureMobileNo, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { OtpView } from '../otp-view/otp-view'

import { getImage } from '@assets'
import { Keyboard } from 'react-native'
import { makeStyles } from './enter-otp.styles'
import { observer } from 'mobx-react-lite'

export interface ModalOtpProps {
  /**
   * Email address
   */
  email: string

  /**
   * Callback to fire on resend
   */
  onResend: FunctionType
  /**
   * to check if OTP is incorrect
   */
  isIncorrectOtp?: boolean

  setVerificationState: FunctionType

  successCallback?: FunctionType

  submitOtp: (otp: string) => { errorMessage?: string; error: boolean }

  screenId: string

}

export const RgEnterOtp: FunctionComponent<ModalOtpProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { onResend, setVerificationState, submitOtp, screenId } = props
  const store = useStores()
  const { personalInformation } = store.UserStore
  const { isAppMinimized } = store

  const [timerValue, setTimerValue] = useState(25)
  const [otp, setOTP] = useState<string>('')

  const [otpError, setOtpError] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const savedTimeOnAppMinimize = useRef(0)
  const timerInterval = useRef()

  useEffect(
    () => (): void => {
      store.OtpStore.stopListeningForOTP()
      store.OtpStore.setOTP('')
      timerInterval.current && clearTimeout(timerInterval.current)

      setOTP('')
      setOtpError('')
    },
    []
  )

  /**
   * This is to ensure that the 25 Seconds OTP Timer keeps running even if the app goes in the background
   */

  useEffect(() => {
    if (isAppMinimized) {
      savedTimeOnAppMinimize.current = Date.now()
      if (timerInterval.current !== null) {
        clearInterval(timerInterval.current)
      }
    } else {
      if (savedTimeOnAppMinimize.current) {
        const elapsedTime = Date.now() - savedTimeOnAppMinimize.current
        const updatedTimerValue = Math.max(0, timerValue - Math.floor(elapsedTime / 1000))
        setTimerValue(updatedTimerValue) // Updating timerValue with remaining time
        savedTimeOnAppMinimize.current = 0 // Reset the value
      }
    }
  }, [isAppMinimized, timerValue])

  useEffect(() => {
    if (timerValue > 0 && !isAppMinimized) {
      timerInterval.current = setInterval(() => {
        setTimerValue(prevState => Math.max(prevState - 1, 0))
      }, 1000) as unknown as number
    } else {
      if (timerInterval.current !== null) {
        clearInterval(timerInterval.current)
      }
    }

    return (): void => {
      clearInterval(timerInterval.current)
    }
  }, [timerValue, isAppMinimized])

  const onResendAction = (): void => {
    onResend()
    setTimerValue(25)
  }

  const onChange = (val: string): void => {
    setOtpError('')
    setOTP(val)
  }

  const onOtpSubmitHandler = async (val): Promise<void> => {
    setOtpError('')
    setIsLoading(true)

    const status = await submitOtp(val)
    if (!status?.error) {
      trackEventCleverTap(TRACK_EVENTS.RG_OTP_SUBMITTED, store.AuthStore, { source: screenId })
      Keyboard.dismiss()
      setVerificationState(2)
    } else if (status?.errorMessage) {
      setOtpError(status.errorMessage)
    }

    setIsLoading(false)
  }

  const onSubmit = (): void => {
    if (otp.length !== 6) {
      setOtpError('Please enter the correct OTP sent to your device.')
      return
    }
    onOtpSubmitHandler(otp)
    setOtpError('')
  }

  const isTimmerVissible = timerValue > 0

  const userEmail = personalInformation?.email || ''
  const userMobile = personalInformation?.mobile || ''

  return (
    <CustomView style={styles.AlertInfoContainer}>
      <CustomView style={styles.Row}>
        <CustomImage source={getImage('image_lock_icon')} style={styles.LockIcon} />
        <CustomView style={styles.HeadingContainer}>
          <CustomText style={styles.OTPText}>Enter OTP</CustomText>
          <CustomView style={styles.Row}>
            <CustomText style={styles.EmailMobileText} numberOfLines={1}>
              {'Sent on '}
              {secureMobileNo(String(userMobile))}
              {!!userMobile && !!userEmail && ' & '}
              {!!userEmail && secureMail(userEmail)}
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <OtpView
        onSubmit={() => {}}
        onChange={onChange}
        shouldAutoFocus={true}
        containerStyle={styles.OtpContainerStyle}
        otpViewStyle={styles.OtpViewStyle}
        OutputTextStyle={styles.OutputTextStyle}
        otp={otp}
      />
      {otpError ? <CustomText style={styles.ErrorText}>{otpError}</CustomText> : null}
      <CustomView style={styles.OTPTextContainer}>
        {isTimmerVissible && (
          <CustomView style={styles.TimerContainer}>
            <CustomText style={styles.NoOtpText}>{`00:${timerValue.toString().padStart(2, '0')}`}</CustomText>
          </CustomView>
        )}
        <CustomTouchableOpacity disabled={isTimmerVissible} onPress={onResendAction}>
          <CustomText style={[styles.ResendOtpText, isTimmerVissible && styles.ResendGreyText]}>{'Resend OTP'}</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
      <CustomButton
        title="Submit"
        type="solid"
        isLoading={isLoading}
        disabled={isLoading || otp.length < 6}
        style={styles.ContainerButton}
        titleStyle={styles.ButtonText}
        loaderColor={colors.palette.white}
        onPress={onSubmit}
        disabledContainerStyle={styles.ButtonDisabledContainer}
      />
    </CustomView>
  )
})
