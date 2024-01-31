import React, { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomLottieView, CustomText, CustomView, Dots } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-loading.styles'
import aadhaarScanLottie from '../../assets/aadhar-scan.json'
import panScanLottie from '../../assets/pan-scan.json'
import faceScanLottie from '../../assets/face-scan.json'
import fetchingDocumentLottie from '../../assets/fetch-documents.json'
import fetchedDocumentLottie from '../../assets/fetch-success.json'
import { DEFAULT_FETCHING_STEPS, KYC_FETCHING_TYPE } from '@constants'
import { useStores } from '@models'
import { AppState, AppStateStatus } from 'react-native'

interface KycLoadingProps {}

export const KycLoading: React.FunctionComponent<KycLoadingProps> = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const lottieRef = useRef(null)

  const store = useStores()
  const { kycFetchingSteps, kycFetchingState, isKycApiLoading, updateKycFetchingState, updateKycFetchingSteps } = store.UserStore
  const docType = kycFetchingSteps.steps[kycFetchingState.active]
  const loop = kycFetchingState.loop

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  useEffect(() => {
    if (!isKycApiLoading && kycFetchingState.loop) {
      // if last step
      if (kycFetchingState.active + 1 >= kycFetchingSteps.steps.length) {
        updateKycFetchingSteps(DEFAULT_FETCHING_STEPS)
      } else {
        updateKycFetchingState({
          active: kycFetchingState.active + 1,
          loop: false,
        })
      }
    }
  }, [isKycApiLoading, kycFetchingState])

  const onAnimationFinish = () => {
    if (kycFetchingState.active === kycFetchingSteps.loadingStep && isKycApiLoading) {
      updateKycFetchingState({
        active: kycFetchingState.active,
        loop: true,
      })
    } else if (kycFetchingState.active < kycFetchingSteps.steps.length - 1) {
      updateKycFetchingState({
        active: kycFetchingState.active + 1,
        loop: false,
      })
    } else {
      updateKycFetchingSteps(DEFAULT_FETCHING_STEPS)
      updateKycFetchingState({
        active: 0,
        loop: false,
      })
      console.log('start next flow')
    }
  }
  const getLoadingData = () => {
    switch (docType) {
      case KYC_FETCHING_TYPE.AADHAAR:
        return {
          title: 'Verifying Aadhaar details',
          showThreeDots: true,
          lottie: aadhaarScanLottie,
          style: styles.LottieView,
        }
      case KYC_FETCHING_TYPE.PAN:
        return {
          title: 'Verifying PAN details',
          showThreeDots: true,
          lottie: panScanLottie,
          style: styles.LottieView,
        }
      case KYC_FETCHING_TYPE.DOCUMENT_FETCHING:
        return {
          title: 'Fetching your documents',
          showThreeDots: true,
          lottie: fetchingDocumentLottie,
          style: styles.LottieFetchingView,
          containerStyle: styles.FetchingContainerStyle,
        }
      case KYC_FETCHING_TYPE.DOCUMENT_FETCHED:
        return {
          title: 'Document fetched successfully',
          lottie: fetchedDocumentLottie,
          style: styles.LottieFetchedView,
          containerStyle: styles.FetchedContainerStyle,
        }
      case KYC_FETCHING_TYPE.AADHAAR_FETCHED:
        return {
          title: 'Aadhaar fetched successfully',
          lottie: fetchedDocumentLottie,
          style: styles.LottieFetchedView,
          containerStyle: styles.FetchedContainerStyle,
        }
      case KYC_FETCHING_TYPE.SELFIE:
        return {
          title: 'Analysing your selfie',
          showThreeDots: true,
          subTitle: 'This may take a few seconds',
          lottie: faceScanLottie,
          style: styles.LottieSelfieView,
          containerStyle: styles.SelfieContainerStyle,
        }
      default:
        return {}
    }
  }

  const loadingData = getLoadingData()
  return (
    <CustomView style={styles.KycLoadingContainer}>
      <CustomImage source={images['image_kyc_loading_left']} style={[styles.KycBgStyle, styles.KycLoadingLeftBg]} />
      <CustomImage source={images['image_kyc_loading_right']} style={[styles.KycBgStyle, styles.KycLoadingRightBg]} />
      <CustomView style={styles.KycLoadingBody}>
        <CustomView style={loadingData.containerStyle || {}}>
          <CustomLottieView
            source={loadingData.lottie}
            autoPlay={true}
            loop={loop}
            key={docType + loop}
            style={loadingData.style}
            onAnimationFinish={onAnimationFinish}
            ref={lottieRef}
          />
        </CustomView>
        <CustomView style={styles.TitleContainer}>
          <CustomText style={styles.LottieTitle} numberOfLines={1}>
            {loadingData.title}
          </CustomText>
          {loadingData.showThreeDots && <Dots style={styles.DotStyle} />}
        </CustomView>

        <CustomText style={styles.LottieSubTitle} numberOfLines={1}>
          {loadingData.subTitle}
        </CustomText>
      </CustomView>
    </CustomView>
  )
})
