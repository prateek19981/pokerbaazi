import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { IconWidth, styles } from './share-screenshot.styles'
import { ScreenshotShareModalProps } from './share-screenshot.props'
import { colors, Icon } from '@theme'
import { CustomImage } from '../custom-image/custom-image'
import { Device } from '@utils'
import { captureScreen } from 'react-native-view-shot'
import Share from 'react-native-share'
import { SwipeModal } from '../swipe-modal/swipe-modal'

export const ScreenshotShareModal = memo(forwardRef((props: ScreenshotShareModalProps, ref) => {
  const shareScreenshotModalRef = useRef(null)
  const footerRef = useRef(null)
  const [imageUri, setImageUri] = useState('')
  const shareOptions = useRef({
    title: 'Share Title',
    url: '',
    type: 'image/jpeg',
  })

  const show = useRef(() => {
    shareScreenshotModalRef.current.show()
  }).current

  const hide = useRef(() => {
    shareScreenshotModalRef.current.hide()
  }).current

  const captureScreenshot = useRef(async () => {
    captureScreen().then(uri => {
      console.log('screenshot captured by view-shot')
      shareOptions.current.url = Device.isAndroid ? 'file://' + uri : uri
      setImageUri(shareOptions.current.url)
      show()
    })
  }).current

  const shareScreenshot = useRef(() => {
    Share.open(shareOptions.current)
      .then(res => {
        hide()
        console.log(res)
      })
      .catch(err => {
        err && console.log(err)
      })
  }).current

  useImperativeHandle(ref, () => ({ show, hide, captureScreenshot }))

  // const screenshotImage = useMemo(() => {
  //   return  <CustomImage resizeMode='contain' source={{ uri: imageUri }} style={styles.Screenshot} />
  // }, [imageUri])

  return (
    <SwipeModal
      ref={shareScreenshotModalRef}
      isVisible={false}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.ModalContainerStyle}
      animationOffset={-500}
    >
      <View style={styles.Container}>
        <CustomImage resizeMode='contain' source={{ uri: imageUri }} style={styles.Screenshot} />
        <View style={styles.FooterContainer} ref={footerRef} >
          <TouchableOpacity onPress={shareScreenshot} style={styles.ShareButton} activeOpacity={0.6}>
            <Text style={styles.ShareButtonText}>SHARE</Text>
          </TouchableOpacity>
          <View style={styles.IconsContainer}>
            <TouchableOpacity onPress={hide} style={styles.IconContainer} activeOpacity={0.6}>
              <Icon name={'header-cross'} size={IconWidth} color={colors.palette.green4E} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

    </SwipeModal>
  )
})
)
