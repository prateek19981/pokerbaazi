import React, { useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomButton, CustomImage, CustomScrollView, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './selfie-details.styles'
import { View } from 'react-native'
import { useStores } from '@models'
import { CameraPermissionDialog } from '../camera-permission-dialog/camera-permission-dialog'
import { getImage } from '@assets'

interface SelfieDetailsProps {}

const imageUrlToBase64 = async (imageUrl: string) => {
  const response = await fetch(imageUrl)
  const blob = await response.blob()
  return new Promise((resolve, reject) => {
    try {
      const reader = new FileReader()
      reader.onload = function () {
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
    description: `Kindly remove any hat, face mask, or any other accessories.`,
  },
  {
    image: getImage('image_kyc_selfie_2'),
    title: 'Choose a spot with good lighting',
    description: `Good light plays a huge role in capturing a high quality image`,
  },
  {
    image: getImage('image_kyc_selfie_3'),
    title: 'Elevate your phone to eye level',
    description: `Arrange your face within the frame displayed on the screen and take a selfie`,
  },
]
export const SelfieDetails: React.FunctionComponent<SelfieDetailsProps> = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { launchCaptureSelfie, kycDocDetails, checkPermissionCamera } = store.UserStore

  const [activeIndex, setActiveIndex] = useState(0)
  const [isLoading, setLoading] = useState(false)

  const onProgressChange = (_, activeItemIndex) => {
    activeItemIndex = Math.round(activeItemIndex) % data.length
    setActiveIndex(activeItemIndex)
  }

  const onCaptureSelfie = async (attemptCount = 0, kycDoc) => {
    setLoading(true)
    let base64 = ''
    if (kycDoc.selfie.faceMatch && kycDoc.address.imageUrl) {
      const linkBase64 = await imageUrlToBase64(kycDoc.address.imageUrl)
      if (!String(linkBase64 || '').includes('data:image') && attemptCount < 4) {
        const kycStatusData = await store.UserStore.getKycStatus()
        return onCaptureSelfie(attemptCount + 1, kycStatusData?.kycDocDetails)
      }
      base64 = String(linkBase64 || '').replace(/^data:(.*,)?/, '')
    }
    const payload = {
      base64,
      imageUrl: kycDocDetails.address.imageUrl,
    }
    setLoading(false)
    trackEventCleverTap(TRACK_EVENTS.KYC_SELFIE_CLICKED, store?.AuthStore, {})
    launchCaptureSelfie(payload)
  }

  const launchSdk = async () => {
    const result = await checkPermissionCamera()
    if (result) {
      onCaptureSelfie(0, kycDocDetails)
    }
  }
  const Pagination = () => {
    return (
      <View style={styles.PaginationContainer}>
        {data.map((_, index) => (
          <View key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
        ))}
      </View>
    )
  }

  return (
    <>
      <CustomScrollView contentContainerStyle={styles.SelfieDetails}>
        <CustomText style={styles.SelfieDetailsTitle}>Take a Selfie</CustomText>
        <CustomText
          style={styles.SelfieDetailsSubtitle}
        >{`Your selfie is for verification purposes only and won't be posted on your PokerBaazi profile`}</CustomText>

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
            onPress={launchSdk}
          />
        </CustomView>
      </CustomScrollView>
      <CameraPermissionDialog handleSubmit={launchSdk} />
    </>
  )
})
