import { observer } from 'mobx-react-lite'
import React, { useCallback, useState } from 'react'
import { Keyboard } from 'react-native'

import { CustomTouchableOpacity, Icon, ModalBottomSlides } from '@components'
import { useTheme } from '@theme'

import { useStores } from '@models'
import { RgEnterOtp } from './components/enter-otp'
import { RgOtpSuccess } from './components/otp-success'
import { RgConfirmLimitChanges } from './components/rg-confirm-limit-changes'
import { makeStyles } from './otp-flow-rg.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface OtpDialogProps {
  isVisible: boolean
  onModalHide: FunctionType
  successCallback?: FunctionType
  placeHolders: {
    heading: string
    subHeading?: string
  }
  activeStep?: number
  enableBackdrop?: boolean
  submitOtp: (otp: string) => Promise<{ errorMessage?: string; error: boolean }>
  limitChangesComponent: React.ReactNode
  title: string
  onFlowEndCallback?: FunctionType
  screenId: string
}

export const OtpDialogRg: React.FunctionComponent<OtpDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const {
    isVisible,
    onModalHide,
    successCallback,
    placeHolders,
    enableBackdrop,
    activeStep,
    submitOtp,
    limitChangesComponent,
    title,
    onFlowEndCallback,
    screenId
  } = props
  const [verificationState, setVerificationState] = useState(activeStep || 0)
  const rootStore = useStores()
  const { personalInformation } = rootStore.UserStore
  const { sendingOTP } = rootStore.OtpStore
  const enableSwipe = enableBackdrop

  const customModalHide = (): void => {
    onModalHide()
    if (verificationState >= 2 && onFlowEndCallback) {
      onFlowEndCallback()
    }
  }

  const onModalClose = useCallback(() => {
    if (enableSwipe) {
      customModalHide()
    }
  }, [verificationState])

  const onConfirm = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.RG_OTP_INITIATED, rootStore.AuthStore, { source: screenId })
    let sentTo
    personalInformation.email ? (sentTo = 'both') : (sentTo = 'mobile')
    const payload = { send_for: 'responsible-gaming', send_to: sentTo }
    const status = await rootStore.OtpStore.requestOtp('ResponsibleGaming', payload)
    status && setVerificationState(1)
  }

  const onResendHandler = async (): Promise<void> => {
    if (!sendingOTP) {
      let sentTo
      personalInformation.email ? (sentTo = 'both') : (sentTo = 'mobile')
      const payload = { send_for: 'responsible-gaming', send_to: sentTo }
      await rootStore.OtpStore.requestOtp('ResponsibleGaming', payload)
    }
  }

  const renderData = [
    <RgConfirmLimitChanges
      key={1}
      onConfirm={onConfirm}
      onModalHide={customModalHide}
      limitChangesComponent={limitChangesComponent}
      title={title}
    />,
    <RgEnterOtp
      key={2}
      email={personalInformation.email}
      onResend={onResendHandler}
      setVerificationState={setVerificationState}
      successCallback={successCallback}
      submitOtp={submitOtp}
      screenId={screenId}
    />,
    <RgOtpSuccess key={3} onModalHide={customModalHide} placeHolders={placeHolders} />
  ]

  return (
    <ModalBottomSlides
      activeSlide={verificationState}
      isVisible={isVisible}
      onModalHide={onModalClose}
      tag={'kyc-email-dailog'}
      renderData={renderData}
      containerStyle={styles.Container}
      enableSwipe={enableSwipe}
    >
      {!enableSwipe && (
        <CustomTouchableOpacity
          style={styles.CrossContainer}
          onPress={() => {
            if (verificationState === 1) {
              trackEventCleverTap(TRACK_EVENTS.RG_OTP_CANCELLED, rootStore.AuthStore, { source: screenId })
            }
            Keyboard.dismiss()
            customModalHide()
          }}
        >
          <Icon name={'header-cross'} size={20} color={colors.palette.black00} />
        </CustomTouchableOpacity>
      )}
    </ModalBottomSlides>
  )
})
