import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Alert, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './share-screenshot.styles'
import { ScreenshotShareModalProps } from './share-screenshot.props'
import { Device, CaptureShot } from '@utils'
import Share from 'react-native-share'
import { SwipeModal } from '../swipe-modal/swipe-modal'
import { ShareDialog } from 'react-native-fbsdk-next'
import { CustomImage } from '../custom-image/custom-image'
import Facebook from './assets/facebook-icon.svg'
import Twitter from './assets/twitter-icon.svg'
import Whatsapp from './assets/whatsapp-icon.svg'
import Instagram from './assets/instagram-icon.svg'
import { Sentry } from '@services'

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
    shareScreenshotModalRef.current.show()
  }).current

  const hide = useRef(() => {
    shareScreenshotModalRef.current.hide()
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
    const options = { ...shareOptions.current, social, ...(Device.isIOS && social === Share.Social.WHATSAPP && { message: '' }) }
    !options.social && delete options.social
    const shareType = options.social ? 'shareSingle' : 'open'
    Share[shareType](options)
      .then(res => {
        hide()
      })
      .catch(err => { Sentry.log(`Share failed : ${err}`) })
  }).current

  const shareScreenshotFacebook = useRef(() => {
    ShareDialog.canShow({
      contentType: 'photo',
      photos: [{ imageUrl: shareOptions.current.url, userGenerated: true }],
    }).then((canShow) => {
      if (canShow) {
        ShareDialog.show({
          contentType: 'photo',
          photos: [{ imageUrl: shareOptions.current.url, userGenerated: true }],
        })
      }
    }).catch(err => {
      Alert.alert('Facebook app is not installed')
      err && console.log(err)
    })
  }).current

  const shareScreenshotWhatsapp = useRef(() => {
    shareScreenshot(Share.Social.WHATSAPP)
  }).current

  const shareScreenshotTwitter = useRef(() => {
    shareScreenshot(Share.Social.TWITTER)
  }).current

  const shareScreenshotInstagram = useRef(() => {
    shareScreenshot(Share.Social.INSTAGRAM)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, captureScreenshot }))

  return (
    <SwipeModal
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
            <Text style={styles.ShareHelperText}>You just took a screenshot. Share this with your friends</Text>
          </View>
          <View style={styles.ShareBodyContainer}>
            <CustomImage resizeMode='contain' source={{ uri: imageUrl }} style={styles.Screenshot} />
            <View style={styles.ShareSocialMediaContainer}>
              <View style={styles.ShareSocialMediaRowContainer}>
                <TouchableOpacity onPress={shareScreenshotFacebook} style={styles.SocialIcon}>
                  <Facebook height={50} width={50} />
                  <Text style={styles.SocialIconText}>Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={shareScreenshotTwitter} style={styles.SocialIcon}>
                  <Twitter height={50} width={50} />
                  <Text style={styles.SocialIconText}>Twitter</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.ShareSocialMediaRowContainer}>
                <TouchableOpacity onPress={shareScreenshotWhatsapp} style={styles.SocialIcon}>
                  <Whatsapp height={50} width={50} />
                  <Text style={styles.SocialIconText}>WhatsApp</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={shareScreenshotInstagram} style={styles.SocialIcon}>
                  <Instagram height={50} width={50} />
                  <Text style={styles.SocialIconText}>Instagram</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => shareScreenshot()} style={styles.ShareButton} activeOpacity={0.6}>
                <Text style={styles.ShareButtonText}>SHARE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

    </SwipeModal>
  )
})
)
