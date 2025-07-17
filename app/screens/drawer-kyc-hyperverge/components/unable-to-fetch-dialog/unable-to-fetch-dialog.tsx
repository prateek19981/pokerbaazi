import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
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
  DOCUMENT_DIFFERENT_ADDRESS = 'document_different_address',
  DOCUMENT_DIFFERENT_PAN = 'document_different_pan',
  PAN_IS_NOT_PERSONEL = 'pan_is_not_personal',
  FORCE_AADHAAR = 'force_aadhaar',
  PARTIAL_BAN_DETECTED = 'partial_ban_detected'
}

export const UnableToFetchDialog: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const {
    kycIsUnableToFetch: isVisible,
    updateKycIsUnableToFetch,
    updateKycShowManualKyc,
    kycActiveWorkflow,
    kycDocDetails,
    reKycStatus,
    reKycWorkflow,
    reKycDocDetails,
    forceAadhaar,
    reKycCount
  } = store.UserStore

  const navigation = useNavigation()
  const docDetails = reKycStatus ? reKycDocDetails : kycDocDetails
  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow

  const onModalHide = (): void => {
    updateKycIsUnableToFetch(false)
  }

  const handleUpdateManually = (): void => {
    trackEventCleverTap(TRACK_EVENTS.KYC_DIGILOCKER_ERROR_BS_CLICKED, store?.AuthStore, {
      button: 'UploadManual',
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    updateKycShowManualKyc(true)
    onModalHide()
  }

  const handleRetryDigilocker = (): void => {
    trackEventCleverTap(TRACK_EVENTS.KYC_DIGILOCKER_ERROR_BS_CLICKED, store?.AuthStore, {
      button: 'Retry Digilocker',
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    updateKycShowManualKyc(false)
    onModalHide()
  }

  const handlePanRetry = (): void => {
    onModalHide()
  }

  const unableToFetchData = {
    [UNABLE_FETCH_STATES.AADHAAR]: {
      title: 'Unable to fetch documents from Digilocker',
      subTitle: 'Don\'t worry! You can either retry or upload the documents manually.',
      secondaryAction: handleUpdateManually,
      secondaryText: 'Upload Manually',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retry Digilocker',
      disableModalHide: false
    },
    [UNABLE_FETCH_STATES.FORCE_AADHAAR]: {
      title: 'Unable to retrieve Aadhaar from Digilocker',
      titleStyle: styles.CustomTitleStyle,
      subTitle: 'Please try again. As per regulatory guidelines, KYC can only be completed using Aadhaar in your state.',
      secondaryAction: (): void => {},
      secondaryText: '',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retry Digilocker',
      disableModalHide: false
    },
    [UNABLE_FETCH_STATES.PARTIAL_BAN_DETECTED]: {
      title: 'Document not supported. Try using Aadhaar via Digilocker',
      titleStyle: styles.CustomTitleStyle,
      subTitle:
        'As per regulatory norms, we cannot accept Driving License, Voter ID, or Passport issued in Tamil Nadu for KYC. Please use Aadhaar via Digilocker if all your documents are from Tamil Nadu.',
      secondaryAction: (): void => {},
      secondaryText: '',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retry Digilocker',
      disableModalHide: false
    },
    [UNABLE_FETCH_STATES.MANUAL_ADDRESS]: {
      title: 'Unable to fetch document',
      subTitle: 'Don\'t worry! You can either retry uploading the documents manually or proceed via Digilocker',
      secondaryAction: handleUpdateManually,
      secondaryText: 'Upload Manually',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Proceed Via Digilocker',
      disableModalHide: false
    },
    [UNABLE_FETCH_STATES.PAN]: {
      title: 'Unable to fetch PAN',
      subTitle: 'We couldn’t retrieve your PAN, please retry uploading the document.',
      secondaryAction: (): void => navigation.goBack(),
      secondaryText: 'I’ll do it later',
      primaryAction: handlePanRetry,
      primaryText: 'Retry PAN Upload',
      disableModalHide: true
    },
    [UNABLE_FETCH_STATES.SELFIE]: {
      title: 'Unable to fetch selfie',
      subTitle: 'There was an error while you were taking your selfie.',
      secondaryAction: (): void => {},
      secondaryText: '',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retake Selfie',
      disableModalHide: false
    },
    [UNABLE_FETCH_STATES.DOCUMENT_DIFFERENT_ADDRESS]: {
      title: 'Unable to Verify Your Details',
      subTitle: 'Some information in your new document doesn’t match our records. Please check and try again.',
      secondaryAction: handleUpdateManually,
      secondaryText: 'Upload Manually',
      primaryAction: handleRetryDigilocker,
      primaryText: 'Retry Digilocker',
      disableModalHide: false
    },
    [UNABLE_FETCH_STATES.DOCUMENT_DIFFERENT_PAN]: {
      title: 'Unable to Verify Your Details',
      subTitle: 'Some information in your new document doesn’t match our records. Please check and try again.',
      secondaryAction: (): void => navigation.goBack(),
      secondaryText: 'I’ll do it later',
      primaryAction: handlePanRetry,
      primaryText: 'Retry PAN Upload',
      disableModalHide: true
    },
    [UNABLE_FETCH_STATES.PAN_IS_NOT_PERSONEL]: {
      title: 'Unable to verify your PAN',
      subTitle:
        'Only individual PAN cards are accepted for KYC on PokerBaazi. Please ensure the 4th character of your PAN is ‘P’ before retrying.',
      secondaryAction: (): void => navigation.goBack(),
      secondaryText: 'I’ll do it later',
      primaryAction: handlePanRetry,
      primaryText: 'Retry PAN Upload',
      disableModalHide: true
    }
  }

  const getFailedState = (): string => {
    if (workFlow === KYC_WORKFLOWS.ADDRESS_OCR || workFlow === KYC_WORKFLOWS.DIGILOCKER_WORKFLOW) {
      if ((docDetails.address?.docComment || '').toLowerCase().includes('partial ban state user detected')) {
        return UNABLE_FETCH_STATES.PARTIAL_BAN_DETECTED
      } else if (forceAadhaar) {
        return UNABLE_FETCH_STATES.FORCE_AADHAAR
      } else if (docDetails.address?.docComment?.includes('not matched')) {
        return UNABLE_FETCH_STATES.DOCUMENT_DIFFERENT_ADDRESS
      }
      return docDetails.address.type !== 'aadhar' ? UNABLE_FETCH_STATES.MANUAL_ADDRESS : UNABLE_FETCH_STATES.AADHAAR
    } else if (workFlow === KYC_WORKFLOWS.PAN_OCR) {
      if (docDetails.pan?.docComment?.includes('not matched')) {
        return UNABLE_FETCH_STATES.DOCUMENT_DIFFERENT_PAN
      } else if ((docDetails.pan?.docComment || '').toLowerCase().includes('pan is not personal')) {
        return UNABLE_FETCH_STATES.PAN_IS_NOT_PERSONEL
      }
      return UNABLE_FETCH_STATES.PAN
    } else if (workFlow === KYC_WORKFLOWS.SELFIE_CAPTURE) {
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
      onBackdropPress={renderData.disableModalHide ? (): void => {} : onModalHide}
      slideDirection={'bottom'}
      onModalHide={renderData.disableModalHide ? (): void => {} : onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={false}
    >
      <CustomView style={styles.DetailsContainer}>
        <CustomView style={styles.Row}>
          <CustomImage source={getImage('image_kyc_unable_to_fetch')} style={styles.UnableToFetchIcon} />
          <CustomText style={[styles.InfoHeading, renderData?.titleStyle || {}]}>{renderData.title}</CustomText>
        </CustomView>
        {renderData.subTitle
          ? (
            <CustomText style={styles.InfoDetailText}>{renderData.subTitle}</CustomText>
          )
          : (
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
