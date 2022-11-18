import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Alert, View } from 'react-native'

import { Device, CaptureShot, RNShare } from '@utils'
import { Sentry, RNFbsdk } from '@services'

import { CustomTouchableOpacity, CustomImage, CustomText } from '../custom-native-components'
import { SwipeModal } from '../swipe-modal/swipe-modal'

import Facebook from './assets/facebook-icon.svg'
import Twitter from './assets/twitter-icon.svg'
import Whatsapp from './assets/whatsapp-icon.svg'
import Instagram from './assets/instagram-icon.svg'

import { ScreenshotShareModalProps } from './share-screenshot.props'
import { styles } from './share-screenshot.styles'

export const ScreenshotShareModal = memo(forwardRef((props: ScreenshotShareModalProps, ref) => {
  const shareScreenshotModalRef = useRef(null)
  const footerRef = useRef(null)
  const shareOptions = useRef({
    title: 'PokerBaazi.com',
    url: '',
    type: 'image/jpeg',
  })
  const [imageUrl, setImageUrl] = useState(null)

  const show = useRef(() => {
    shareScreenshotModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    shareScreenshotModalRef.current?.hide()
  }).current

  const captureScreenshot = useRef(async () => {
    CaptureShot.captureScreen().then(uri => {
      shareOptions.current.url = Device.isAndroid ? 'file://' + uri : uri
      setImageUrl(shareOptions.current.url)
      show()
    })
  }).current

  const shareScreenshot = useRef((social?: string) => {
    // 'message' key required and must not be null for Whatsapp image sharing to work in iOS
    // Check react-native-share/ios/WhatsAppShare.m - react-native-share@6.2.0 for the issue
    const options = { ...shareOptions.current, social, ...(Device.isIOS && social === RNShare.Social.WHATSAPP && { message: '' }) }
    !options.social && delete options.social
    const shareType = options.social ? 'shareSingle' : 'open'
    RNShare[shareType](options as any)
      .then(hide)
      .catch(err => { Sentry.log(`Share failed : ${err}`) })
  }).current

  const shareScreenshotFacebook = useRef(() => {
    RNFbsdk.ShareDialog.canShow({
      contentType: 'photo',
      photos: [{ imageUrl: shareOptions.current.url, userGenerated: true }],
    }).then(async (canShow) => {
      if (canShow) {
        await RNFbsdk.ShareDialog.show({
          contentType: 'photo',
          photos: [{ imageUrl: shareOptions.current.url, userGenerated: true }],
        })
      }
    }).catch(() => {
      Alert.alert('Facebook app is not installed')
    })
  }).current

  const shareScreenshotWhatsapp = useRef(() => {
    shareScreenshot(RNShare.Social.WHATSAPP)
  }).current

  const shareScreenshotTwitter = useRef(() => {
    shareScreenshot(RNShare.Social.TWITTER)
  }).current

  const shareScreenshotInstagram = useRef(() => {
    shareScreenshot(RNShare.Social.INSTAGRAM)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, captureScreenshot }))

  return (
    <SwipeModal
      tag={'ShareScreenshot'}
      ref={shareScreenshotModalRef}
      isVisible={false}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      animationOffset={-500}
    >
      <View style={styles.Container}>
        <View style={styles.ShareContainer} ref={footerRef} >
          <View style={styles.ShareSocialMediaRowContainer}>
            <CustomText style={styles.ShareHelperText}>You just took a screenshot. Share this with your friends</CustomText>
          </View>
          <View style={styles.ShareBodyContainer}>
            <CustomImage resizeMode='contain' source={{ uri: imageUrl }} style={styles.Screenshot} />
            <View style={styles.ShareSocialMediaContainer}>
              <View style={styles.ShareSocialMediaRowContainer}>
                <CustomTouchableOpacity onPress={shareScreenshotFacebook} style={styles.SocialIcon}>
                  <Facebook height={50} width={50} />
                  <CustomText style={styles.SocialIconText}>Facebook</CustomText>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={shareScreenshotTwitter} style={styles.SocialIcon}>
                  <Twitter height={50} width={50} />
                  <CustomText style={styles.SocialIconText}>Twitter</CustomText>
                </CustomTouchableOpacity>
              </View>
              <View style={styles.ShareSocialMediaRowContainer}>
                <CustomTouchableOpacity onPress={shareScreenshotWhatsapp} style={styles.SocialIcon}>
                  <Whatsapp height={50} width={50} />
                  <CustomText style={styles.SocialIconText}>WhatsApp</CustomText>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={shareScreenshotInstagram} style={styles.SocialIcon}>
                  <Instagram height={50} width={50} />
                  <CustomText style={styles.SocialIconText}>Instagram</CustomText>
                </CustomTouchableOpacity>
              </View>
              <CustomTouchableOpacity onPress={() => shareScreenshot()} style={styles.ShareButton}>
                <CustomText style={styles.ShareButtonText}>SHARE</CustomText>
              </CustomTouchableOpacity>
            </View>
          </View>
        </View>
      </View>

    </SwipeModal>
  )
})
)
