import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, CustomLottieView, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { AppHaptics, deeplinkNavigate, Device } from '@utils'
import { useTheme } from '@theme'

import { ModalAnimation, ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { makeStyles } from './notification.style'
import { BlurView } from '@react-native-community/blur'

interface NotificationProps {
  notificationData: {
    messageId: string,
    title: string,
    description: string,
    imageUrl: string,
    duration?: number
    redirectionData?: any
    numberOfLinesDescription?: number
  }
  navigationRef?: any
}

const CustomBlurView = Device.isIOS ? BlurView : View

export const Notification: React.FunctionComponent<NotificationProps> = (props) => {

  const { notificationData, navigationRef } = props
  const { messageId, title, description, imageUrl, duration = 3000, redirectionData, numberOfLinesDescription = 4 } = notificationData

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const modalRef = useRef(null)
  const timeoutRef = useRef(null)

  const store = useStores()
  const [isVisible, setVisible] = useState(true)

  const onModalHide = useRef(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    setVisible(false)
    store.ToasterStore.removeNotification(messageId)
  }).current

  const hide = useRef(() => {
    modalRef.current?.hide()
  }).current

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
    }
    timeoutRef.current = setTimeout(hide, duration)
  }, [])

  const handlePress = useRef(() => {
    hide()
    deeplinkNavigate(navigationRef.current, redirectionData, store)
  }).current

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={modalRef}
      tag={'ToasterNotification'}
      slideDirection={'top'}
      backdropColor={colors.palette.transparent}
      contentContainerStyle={[styles.ContentContainer, Device.isAndroid && styles.ContentContainerAndroid]}
      containerStyle={styles.ModalContainerStyle}
      isVisible={isVisible}
      showHeader={false}
      enableSwipe={true}
      onModalHide={onModalHide}
      onBackdropPress={hide}
      modalStyle={styles.ModalStyle}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.5 }}
    >
      <CustomBlurView style={styles.InnerContainer}>
        <CustomTouchableOpacity activeOpacity={1} onPress={handlePress} style={styles.ContainerPress} disabled={!redirectionData}>
          {imageUrl
            ? <CustomImage source={{ uri: imageUrl }} style={styles.IconImage} />
            : <CustomLottieView source={require('../../assets/lotties/notification-message.lottie')} autoPlay={true} style={[styles.IconImage, styles.IconLottie]} loop={true}/>
          }
          <View style={styles.BodyContainer}>
            <CustomFastText style={styles.Title} numberOfLines={1} ellipsizeMode={'tail'}>{title}</CustomFastText>
            <CustomFastText style={styles.Body} numberOfLines={Number(numberOfLinesDescription || 4) || 4} ellipsizeMode={'tail'}>{description}</CustomFastText>
          </View>
        </CustomTouchableOpacity>
      </CustomBlurView>
    </SwipeModal>
  )
}
