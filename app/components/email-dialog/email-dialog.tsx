import React, { useCallback, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Keyboard } from 'react-native'

import { CustomTouchableOpacity, Icon, ModalBottomSlides } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './email-dialog.styles'
import { useStores } from '@models'
import { EmailStep1 } from './email-step-1'
import { EmailStep2 } from './email-step-2'
import { EmailStep3 } from './email-step-3'

const screenId = 'kyc-verify-email'
const OTP_PAYLOAD = { send_to: 'email', send_for: 'email-verify' }

interface EmailDialogProps {
  isVisible: boolean
  onModalHide: FunctionType
  onBackButtonPress: FunctionType
  successCallback?: FunctionType
  placeHolders: ObjectType
  activeStep?: number
  successModalType?: string
  downloadStatementCallback?: () => Promise<void>
  enableBackdrop?: boolean
}

export const EmailDialog: React.FunctionComponent<EmailDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const {
    isVisible,
    onModalHide,
    onBackButtonPress,
    successCallback,
    placeHolders,
    activeStep = 0,
    successModalType = '',
    downloadStatementCallback,
    enableBackdrop
  } = props
  const [verificationState, setVerificationState] = useState(activeStep || 0)
  const rootStore = useStores()
  const { sendingOTP } = rootStore.OtpStore
  const { personalInformation, reKycStatus, reKycCount } = rootStore.UserStore
  const enableSwipe = verificationState >= 2 || enableBackdrop

  const onModalClose = useCallback(() => {
    if (enableSwipe) {
      onModalHide()
    }
  }, [verificationState])

  const onResendHandler = (): void => {
    if (!sendingOTP) {
      trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_RESEND_OTP, rootStore?.AuthStore, {
        kyc_type: reKycStatus ? 'rekyc' : 'new',
        rekyc_count: reKycCount
      })
      rootStore.OtpStore.requestOtp(screenId, OTP_PAYLOAD)
    }
  }

  const renderData = [
    <EmailStep1
      key={1}
      downloadStatementCallback={downloadStatementCallback}
      setVerificationState={setVerificationState}
      successCallback={successCallback}
      placeHolders={placeHolders}
    />,
    <EmailStep2
      key={2}
      email={personalInformation.email}
      enabled={true}
      onResend={onResendHandler}
      onEditClick={() => {
        trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_EDIT_CLICKED, rootStore?.AuthStore, {
          kyc_type: reKycStatus ? 'rekyc' : 'new',
          rekyc_count: reKycCount
        })
        setVerificationState(0)
      }}
      setVerificationState={setVerificationState}
      successCallback={successCallback}
      downloadStatementCallback={downloadStatementCallback}
    />,
    <EmailStep3 key={3} onModalHide={onModalHide} successModalType={successModalType} />
  ]
  return (
    <ModalBottomSlides
      activeSlide={activeStep || verificationState}
      isVisible={isVisible}
      onModalHide={onModalClose}
      tag={'kyc-email-dailog'}
      renderData={renderData}
      containerStyle={styles.Container}
      enableSwipe={enableSwipe}
    >
      {!enableBackdrop && (
        <CustomTouchableOpacity
          style={styles.CrossContainer}
          onPress={() => {
            Keyboard.dismiss()
            verificationState >= 2 ? onModalHide() : onBackButtonPress()
          }}
        >
          <Icon name={'header-cross'} size={20} color={colors.palette.black00} />
        </CustomTouchableOpacity>
      )}
    </ModalBottomSlides>
  )
})
