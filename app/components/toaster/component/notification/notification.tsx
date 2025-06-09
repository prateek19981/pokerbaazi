import React, { JSX, useEffect, useRef, useState } from 'react'
import { ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import { BlurView } from '@react-native-community/blur'
import { ModalAnimation, ModalType, SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import { CustomFastText, CustomImage, CustomLottieView, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { AppHaptics, deeplinkNavigate, Device, GameLobbyUtils, getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { Lotties } from '@assets'

import { makeStyles } from './notification.style'
import { GameVariants, LOBBY_LIST_TYPE } from '@constants'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface RedirectionData extends CashGameTableType {
  isMegaSplash: boolean
}

export interface NotificationDataType {
  messageId: string
  title: string
  description: string
  imageUrl: string
  imageStyle: StyleProp<ImageStyle>
  duration?: number
  redirectionData: RedirectionData
  numberOfLinesDescription?: number
  containerStyle?: StyleProp<ViewStyle>
  actionButtonStyle?: StyleProp<ViewStyle>
  titleStyle?: StyleProp<TextStyle>
  actionButton?: string | boolean
}

export interface NotificationProps {
  notificationData: NotificationDataType
}

const CustomBlurView = Device.isIOS ? BlurView : View

export const Notification = (props: NotificationProps): JSX.Element => {

  const { notificationData } = props
  const { messageId, title, description, imageUrl, imageStyle, duration = 3000, redirectionData, containerStyle = {}, actionButton = '', actionButtonStyle = {}, titleStyle = {}, numberOfLinesDescription = 4 } = notificationData

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const modalRef = useRef<SwipeModalRef>(null)
  const timeoutRef = useRef<any>(null)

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

  const handlePress = (): void => {
    hide()

    if (redirectionData?.isMegaSplash) {
      const table = store.PokerTables.activeTable as PokerTableView
      const gameState = table?.c?.gameState ?? {}
      GameLobbyUtils.onCashGameItemPress(redirectionData, redirectionData.roomName)
      trackEventCleverTap(TRACK_EVENTS.STP_OTHER_TABLE_NUDGE_CLICK, store.AuthStore, {
        target_big_blind: redirectionData.bigBlind,
        target_game_type: GameVariants[redirectionData.gameId],
        target_list_type: LOBBY_LIST_TYPE[redirectionData.lobbyId],
        source_big_blind: gameState.gameBigBlind,
        source_game_type: GameVariants[gameState.gameId],
        source_list_type: getGameListType(gameState)
      })
    } else {
      deeplinkNavigate(redirectionData as DeeplinkNavigationDataType)
    }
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
      contentContainerStyle={[styles.ContentContainer, Device.isAndroid && styles.ContentContainerAndroid] as ViewStyle}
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
        <CustomTouchableOpacity activeOpacity={1} onPress={redirectionData?.isMegaSplash ? (): null => null : handlePress} style={[styles.ContainerPress, containerStyle]} disabled={!redirectionData}>
          {imageUrl
            ? <CustomImage source={{ uri: imageUrl }} style={[styles.IconImage, imageStyle]} />
            : <CustomLottieView source={Lotties.Bell} autoPlay={true} style={[styles.IconImage, styles.IconLottie]} loop={true} />
          }
          <View style={styles.BodyContainer}>
            {title ? <CustomFastText style={[styles.Title, titleStyle]} ellipsizeMode={'tail'}>{title}</CustomFastText> : null}
            {description ? <CustomFastText style={styles.Body} numberOfLines={Number(numberOfLinesDescription || 4) || 4} ellipsizeMode={'tail'}>{description}</CustomFastText> : null}
          </View>
          {actionButton ? (
            <CustomTouchableOpacity activeOpacity={1} onPress={handlePress} style={[styles.ActionButtonContainer, actionButtonStyle]}>
              <CustomFastText style={styles.ActionButtonText}>{actionButton}</CustomFastText>
            </CustomTouchableOpacity>
          ) : null}
        </CustomTouchableOpacity>
      </CustomBlurView>
    </SwipeModal>
  )
}
