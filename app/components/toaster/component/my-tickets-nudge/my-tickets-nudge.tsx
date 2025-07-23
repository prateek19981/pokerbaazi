import { BlurView } from '@react-native-community/blur'
import { AppHaptics, deeplinkNavigate, Device, REDIRECTION_TYPE } from '@utils'
import React, { JSX, useEffect, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { ModalAnimation, ModalType, SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { useStores } from '@models'
import { styles } from './my-tickets-nudge.styles'
import { colors } from '@theme'
import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView } from '@components'
import { getImage } from '@assets'
import { translate } from '@translate'

const CustomBlurView = Device.isIOS ? BlurView : View

export interface MyTicketsNudgeProps {
  duration?: number
}

export const MyTicketsNudge = (props: MyTicketsNudgeProps): JSX.Element => {
  const { duration = 3000 } = props
  const modalRef = useRef<SwipeModalRef>(null)
  const timeoutRef = useRef<any>(null)

  const store = useStores()
  const [isVisible, setVisible] = useState<boolean>(true)
  const onModalHide = useRef(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    setVisible(false)
    store.ToasterStore.removeMyTicketsNudge()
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

  const handlePress = (): void => {
    hide()
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.SCREEN, redirectionParams: {
      redirectionUrl: 'DrawerMyTickets'
    } })
  }

  if (!isVisible) {
    return <></>
  }

  return (
    <SwipeModal
      ref={modalRef}
      tag={'ToasterNotification'}
      slideDirection={'top'}
      backdropColor={colors.palette.transparent}
      contentContainerStyle={styles.ContentContainer}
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
      <CustomTouchableOpacity onPress={handlePress}>
        <CustomView style={[styles.NotificationContainer, Device.isAndroid && styles.ContentContainerAndroid]}>
          <CustomBlurView style={styles.InnerContainer}>
            <CustomImage source={getImage('image_ticket_nudge_ticket')} resizeMode='contain' style={styles.Image} />
            <View style={styles.Line} />
            <CustomFastText style={styles.Message}>{translate('myTickets.nudgeTitle')}</CustomFastText>
          </CustomBlurView>
        </CustomView>
      </CustomTouchableOpacity>
    </SwipeModal>
  )

}
