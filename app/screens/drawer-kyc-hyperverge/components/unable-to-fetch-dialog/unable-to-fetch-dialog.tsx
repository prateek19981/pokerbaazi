import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './unable-to-fetch-dialog.styles'
import { useStores } from '@models'
import { KYC_WORKFLOWS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { getImage } from '@assets'

export enum UNABLE_FETCH_STATES {
  AADHAAR = 'aadhaar',
  MANUAL_ADDRESS = 'manual_address',
  PAN = 'pan',
  SELFIE = 'selfie',
}
interface UnableToFetchDialogProps {}
export const UnableToFetchDialog: React.FunctionComponent<UnableToFetchDialogProps> = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const {
    kycIsUnableToFetch: isVisible,
    updateKycIsUnableToFetch,
    updateKycShowManualKyc,
    kycActiveWorkflow,
    kycDocDetails,
  } = store.UserStore

  const navigation = useNavigation()

  const onModalHide = () => {
    updateKycIsUnableToFetch(false)
  }

  const handleUpdateManually = () => {
    trackEventCleverTap(TRACK_EVENTS.KYC_DIGILOCKER_INITIATED, store?.AuthStore, {
      button: 'UploadManual',
    })
    updateKycShowManualKyc(true)
    onModalHide()
  }

  const handleRetryDigilocker = () => {
    trackEventCleverTap(TRACK_EVENTS.KYC_DIGILOCKER_INITIATED, store?.AuthStore, {
      button: 'Retry Digilocker',
    })
    updateKycShowManualKyc(false)
    onModalHide()
  }

  const handlePanRetry = () => {
    onModalHide()
  }

  const unableToFetchData = {
    [UNABLE_FETCH_STATES.AADHAAR]: {
      title: 'Unable to fetch documents \nfrom Digilocker',
      subTitle: "Don't worry! You can either retry or upload the documents manually.",
      secondaryAction: handleUpdateManually,
      secondaryText: 'Upload Manually',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retry Digilocker',
      disableModalHide: false,
    },
    [UNABLE_FETCH_STATES.MANUAL_ADDRESS]: {
      title: 'Unable to fetch document',
      subTitle: "Don't worry! You can either retry uploading the documents manually or proceed via Digilocker",
      secondaryAction: handleUpdateManually,
      secondaryText: 'Upload Manually',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Proceed Via Digilocker',
      disableModalHide: false,
    },
    [UNABLE_FETCH_STATES.PAN]: {
      title: 'Unable to fetch PAN',
      subTitle: 'We couldn’t retrieve your PAN, please retry uploading the document.',
      secondaryAction: () => navigation.goBack(),
      secondaryText: 'I’ll do it later',
      primaryAction: handlePanRetry,
      primaryText: 'Retry PAN Upload',
      disableModalHide: true,
    },
    [UNABLE_FETCH_STATES.SELFIE]: {
      title: 'Unable to fetch selfie',
      subTitle: 'There was an error while you were taking your selfie.',
      secondaryAction: () => {},
      secondaryText: '',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retake Selfie',
      disableModalHide: false,
    },
  }

  const getFailedState = () => {
    if (kycActiveWorkflow === KYC_WORKFLOWS.ADDRESS_OCR) {
      return kycDocDetails.address.type !== 'aadhar' ? UNABLE_FETCH_STATES.MANUAL_ADDRESS : UNABLE_FETCH_STATES.AADHAAR
    } else if (kycActiveWorkflow === KYC_WORKFLOWS.PAN_OCR) {
      return UNABLE_FETCH_STATES.PAN
    } else if (kycActiveWorkflow === KYC_WORKFLOWS.SELFIE_CAPTURE) {
      return UNABLE_FETCH_STATES.SELFIE
    }
    return ''
  }
  const activeFailedState = getFailedState()
  const renderData = activeFailedState && unableToFetchData[activeFailedState]
  if (!renderData) {
    return null
  }

  return (
    <SwipeModal
      tag={'UnableToFetchDialog'}
      isVisible={isVisible}
      onBackdropPress={renderData.disableModalHide ? () => {} : onModalHide}
      slideDirection={'bottom'}
      onModalHide={renderData.disableModalHide ? () => {} : onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={false}
    >
      <CustomView style={styles.DetailsContainer}>
        <CustomView style={styles.Row}>
          <CustomImage source={getImage('image_kyc_unable_to_fetch')} style={styles.UnableToFetchIcon} />
          <CustomText style={styles.InfoHeading}>{renderData.title}</CustomText>
        </CustomView>
        {renderData.subTitle ? (
          <CustomText style={styles.InfoDetailText}>{renderData.subTitle}</CustomText>
        ) : (
          <CustomText style={styles.InfoDetailEmpty} />
        )}
        <CustomView style={styles.Row}>
          {renderData.secondaryText && (
            <CustomTouchableOpacity onPress={renderData.secondaryAction} style={styles.SecondaryButton}>
              <CustomText style={styles.SecondaryButtonText}>{renderData.secondaryText}</CustomText>
            </CustomTouchableOpacity>
          )}
          <CustomTouchableOpacity onPress={renderData.primaryAction} style={styles.RetryButton}>
            <CustomText style={styles.RetryButtonText}>{renderData.primaryText}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
