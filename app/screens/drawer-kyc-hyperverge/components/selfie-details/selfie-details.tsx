import React, { useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Logger } from '@services'

import { CustomButton, CustomImage, CustomScrollView, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { throttle, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './selfie-details.styles'
import { View } from 'react-native'
import { useStores } from '@models'
import { CameraPermissionDialog } from '../camera-permission-dialog/camera-permission-dialog'
import { getImage } from '@assets'
import { SnackbarStatus } from '@constants'

const imageUrlToBase64 = async (imageUrl: string) => {
  const response = await fetch(imageUrl)
  const blob = await response.blob()
  return new Promise((resolve, reject) => {
    try {
      const reader = new FileReader()
      reader.onload = function (): void {
        resolve(this.result)
      }
      reader.readAsDataURL(blob)
    } catch (e) {
      reject(e)
    }
  })
}

const data = [
  {
    image: getImage('image_kyc_selfie_1'),
    title: 'Remove any accessories',
    description: 'Kindly remove any hat, face mask, or any other accessories.'
  },
  {
    image: getImage('image_kyc_selfie_2'),
    title: 'Choose a spot with good lighting',
    description: 'Good light plays a huge role in capturing a high quality image'
  },
  {
    image: getImage('image_kyc_selfie_3'),
    title: 'Elevate your phone to eye level',
    description: 'Arrange your face within the frame displayed on the screen and take a selfie'
  }
]
export const SelfieDetails: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { launchCaptureSelfie, kycDocDetails, checkPermissionCamera, reKycStatus, reKycDocDetails, reKycCount } = store.UserStore
  const { kycConfig } = store.AppStaticConfigStore

  const [activeIndex, setActiveIndex] = useState(0)
  const [isLoading, setLoading] = useState(false)

  const docDetails = reKycStatus ? reKycDocDetails : kycDocDetails
  const onProgressChange = (_, activeItemIndex): void => {
    activeItemIndex = Math.round(activeItemIndex) % data.length
    setActiveIndex(activeItemIndex)
  }

  const onCaptureSelfie = async (kycDoc, attemptCount = 0): Promise<void> => {
    console.log('onCaptureSelfie callll')
    setLoading(true)
    let base64 = ''
    if (kycDoc.selfie.faceMatch && kycDoc.address.imageUrl) {
      const linkBase64 = await imageUrlToBase64(kycDoc.address.imageUrl)
      if (!String(linkBase64 || '').includes('data:image') && attemptCount < 4) {
        const kycStatusData = await store.UserStore.getKycStatus()
        return onCaptureSelfie(reKycStatus ? kycStatusData?.reKycDocDetails : kycStatusData?.kycDocDetails, attemptCount + 1)
      }
      base64 = String(linkBase64 || '').replace(/^data:(.*,)?/, '')
    }
    const payload = {
      base64,
      imageUrl: docDetails.address.imageUrl
    }
    setLoading(false)
    trackEventCleverTap(TRACK_EVENTS.KYC_SELFIE_CLICKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    launchCaptureSelfie(payload)
  }

  const launchSdk = async (): Promise<void> => {
    Logger.info('KYC: launchSdk clicked')
    setLoading(true)
    if (docDetails.selfie.attemptCount >= kycConfig.maxKycAttemptCount) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'kycAttemptExhausted' })
      setLoading(false)
    } else {
      const result = await checkPermissionCamera()
      if (result) {
        onCaptureSelfie(docDetails, 0)
      } else {
        setLoading(false)
      }
    }
  }

  const throttleLaunchSdk = throttle(() => launchSdk(), 1000)
  const Pagination: React.FC = () => (
    <View style={styles.PaginationContainer}>
      {data.map((_, index) => (
        <View key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </View>
  )

  return (
    <>
      <CustomScrollView contentContainerStyle={styles.SelfieDetails}>
        <CustomText style={styles.SelfieDetailsTitle}>Take a Selfie</CustomText>
        <CustomText style={styles.SelfieDetailsSubtitle}>
          {'Your selfie is for verification purposes only and won\'t be posted on your PokerBaazi profile'}
        </CustomText>

        <CustomView style={styles.CarouselBox}>
          <ReanimatedCarousel
            loop={true}
            width={Device.screenWidth}
            autoPlay={true}
            height={278}
            data={data}
            autoPlayInterval={2000}
            renderItem={({ item }) => {
              const { title = '', image, description } = item
              return (
                <CustomView style={styles.SlideViewContainer}>
                  <CustomImage source={image} style={styles.ImageStyle} contentFit={'contain'} />
                  <CustomText style={styles.SlideTitle}>{title}</CustomText>
                  <CustomText style={styles.SlideDesc}>{description}</CustomText>
                </CustomView>
              )
            }}
            onProgressChange={onProgressChange}
          />
          <Pagination />
        </CustomView>

        <CustomView style={styles.BottomAction}>
          <CustomButton
            title="Capture Selfie"
            type="solid"
            style={styles.ProceedButton}
            titleStyle={styles.ProceedButtonText}
            isLoading={isLoading}
            loaderColor={colors.palette.white}
            onPress={throttleLaunchSdk}
          />
        </CustomView>
      </CustomScrollView>
      <CameraPermissionDialog handleSubmit={throttleLaunchSdk} />
    </>
  )
})
