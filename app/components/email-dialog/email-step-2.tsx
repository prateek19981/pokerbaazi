import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'

import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { CustomButton, CustomText, CustomTouchableOpacity, CustomView, CustomImage } from '@components'
import { OtpView } from './otp-view'
import { makeStyles } from './email-step-2.styles'
import { Device } from '@baazi-games/rn-utils-device'
import { getImage } from '@assets'
import { observer } from 'mobx-react-lite'

export interface ModalOtpProps {
  /**
   * Visibility of popup
   */
  enabled: boolean
  /**
   * Email address
   */
  email: string

  /**
   * Callback to fire on resend
   */
  onResend: () => any
  /**
   * to check if OTP is incorrect
   */
  isIncorrectOtp?: boolean

  onEditClick: FunctionType

  setVerificationState: FunctionType

  successCallback: FunctionType

  downloadStatementCallback?: () => Promise<void>
}

const screenId = 'email-verify-step-2'

export const EmailStep2: FunctionComponent<ModalOtpProps> = observer( props => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { enabled, onResend, setVerificationState, successCallback, downloadStatementCallback } = props
  const store = useStores()
  const { personalInformation, reKycStatus, reKycCount } = store.UserStore

  const [timerValue, setTimerValue] = useState(25)
  const [visible, setVisible] = useState(enabled)
  const [otp, setOTP] = useState<string>('')

  const [otpError, setOtpError] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const savedTimeOnAppMinimize = useRef(0)
  const timerIntervalRef = useRef<number | null>(null)

  useEffect(() => (): void => {
    store.OtpStore.stopListeningForOTP()
    store.OtpStore.setOTP('')
    timerIntervalRef.current && clearTimeout(timerIntervalRef.current)
    setOTP('')
    setOtpError('')
  }, [store.OtpStore])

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
        setTimerValue(updatedTimerValue)
        savedTimeOnAppMinimize.current = 0
      }
    }
  }, [store.isAppMinimized, timerValue])

  useEffect(() => {
    if (timerValue > 0 && !store.isAppMinimized && visible) {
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
  }, [timerValue, store.isAppMinimized, visible])

  useEffect(() => {
    if (enabled) {
      setOTP('')
    }
    setVisible(enabled)
  }, [enabled])

  const onResendAction = (): void => {
    onResend()
    setTimerValue(25)
  }

  const onChange = (updatedOtp): void => {
    setOtpError('')
    setOTP(updatedOtp)
  }

  const onOtpSubmitHandler = async (otp): Promise<void> => {
    setOtpError('')
    trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_OTP_SUBMITTED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    setIsLoading(true)
    const status = await store.UserStore.postKycVerifyEmailCommon(screenId, {
      email: personalInformation.email,
      otp,
      type: 'otp',
      token: ''
    })
    if (!status.error) {
      Keyboard.dismiss()
      if (successCallback) {
        successCallback()
      } else {
        if (downloadStatementCallback) {
          await downloadStatementCallback()
        }
        setVerificationState(2)
      }
    } else if (status.errorMessage) {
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
  const emailAndroidStyles = Device.isAndroid && userEmail.length > Device.screenWidth * 0.09 ? styles.Flex1 : {}
  return (
    <View style={styles.AlertInfoContainer}>
      <CustomText style={styles.OTPText}>Enter OTP</CustomText>
      <CustomView style={styles.Row}>
        <CustomText style={styles.EmailMobileText}>Sent to</CustomText>
        <CustomText style={[styles.EmailMobileText, styles.EmailText, emailAndroidStyles]} numberOfLines={1}>
          {userEmail}
        </CustomText>
        <CustomTouchableOpacity style={styles.Row} onPress={props.onEditClick}>
          <CustomImage source={getImage('image_kyc_edit_filled')} style={styles.EditFilledIcon} />
          <CustomText style={styles.EditText}>Edit</CustomText>
        </CustomTouchableOpacity>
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
      <View style={styles.OTPTextContainer}>
        {isTimmerVissible && (
          <View style={styles.TimerContainer}>
            <CustomText style={styles.NoOtpText}>{`00:${timerValue.toString().padStart(2, '0')}`}</CustomText>
          </View>
        )}
        <CustomTouchableOpacity disabled={isTimmerVissible} onPress={onResendAction}>
          <CustomText style={[styles.ResendOtpText, isTimmerVissible && styles.ResendGreyText]}>Resend OTP</CustomText>
        </CustomTouchableOpacity>
      </View>
      <CustomButton
        title="Confirm OTP"
        type="solid"
        isLoading={isLoading}
        disabled={isLoading || otp.length < 6}
        style={styles.ContainerButton}
        titleStyle={styles.ButtonText}
        loaderColor={colors.palette.white}
        onPress={onSubmit}
        disabledContainerStyle={styles.ButtonDisabledContainer}
      />
    </View>
  )
})
