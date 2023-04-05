import React, { useEffect, useRef, useState } from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { AppHaptics, deeplinkNavigate } from '@utils'
import { useTheme } from '@theme'

import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { makeStyles } from './notification.style'

interface NotificationProps {
  notificationData: {
    messageId: string,
    title: string,
    description: string,
    imageUrl: string,
    duration?: number
    redirectionData?: any
  }
  navigationRef?: any
}

export const Notification: React.FunctionComponent<NotificationProps> = (props) => {

  const { notificationData, navigationRef } = props
  const { messageId, title, description, imageUrl, duration = 3000, redirectionData } = notificationData

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const timeoutRef = useRef(null)

  const store = useStores()
  const [isVisible, setVisible] = useState(true)

  const removeDialogFromStore = () => {
    setTimeout(() => store.ToasterStore.removeNotification(messageId), 250)
  }

  const onModalHide = () => {
    setVisible(false)
    removeDialogFromStore()
  }

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
    }
    timeoutRef.current = setTimeout(onModalHide, duration)
  }, [])

  const handlePress = () => {
    console.log(redirectionData)
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    setVisible(false)
    deeplinkNavigate(navigationRef.current, redirectionData, store)
  }

  return (
    <SwipeModal
      tag={'ToasterNotification'}
      isVisible={isVisible}
      backdropColor={colors.palette.transparent}
      onBackdropPress={onModalHide}
      slideDirection={'top'}
      enableSwipe={true}
      onModalHide={onModalHide}
      animationOffset={150}
      showHeader={false}
      containerStyle={styles.ModalContainerStyle}
    >
      <CustomTouchableOpacity activeOpacity={1} onPress={handlePress} style={styles.Container} disabled={!redirectionData}>
        {imageUrl && <CustomImage source={{ uri: imageUrl }} style={styles.IconImage} />}
        <View style={imageUrl && styles.WithImageView}>
          <Text style={styles.Title}>{title}</Text>
          <Text style={styles.Body}>{description}</Text>
        </View>
      </CustomTouchableOpacity>
    </SwipeModal>
  )
}
