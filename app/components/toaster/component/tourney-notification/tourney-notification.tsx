import { ModalAnimation, ModalType, SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView, Icon } from '@components'
import { colors } from '@theme'
import { useRef, useCallback, useEffect, useMemo } from 'react'
import { deeplinkNavigate } from '@utils'
import { styles } from './tourney-notification.style'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { getTheme } from './tourney-notification.config'

const tableScreens = ['PokerTableMain']

export interface TourneyNotificationType {
  title: string
  description: string
  notification_trigger_time: string
  titleImageUrl: string
  messageId: number
  themeId: number
  redirectionParams: {
    browserHeaderName: string
    redirectionType: string
    redirectionUrl: string
    browserRedirection: string
    extraParams: {
      showHeader: string
      showGeneric: string
      backgroundColor: string
    }
  }
  isVisible: boolean
}

export const TourneyNotification = observer(() => {
  const modalRef = useRef<SwipeModalRef>(null)
  const store = useStores()
  const timeoutRef = useRef<any>(null)

  const currentRoute = store.NavigationState.currentRouteName
  const tourneyNotification = store.ToasterStore.tourneyNotification

  const isOnTable = tableScreens.includes(currentRoute)
  const { themeStyles, duration } = useMemo(() => getTheme(isOnTable, tourneyNotification?.themeId), [tourneyNotification?.themeId])

  const onModalHide = useCallback(() => {
    if (tourneyNotification.messageId) {
      clearTimeout(timeoutRef.current)
      if (duration > 0) {
        store.ToasterStore.hideTourneyNotification()
      }
    }
  }, [tourneyNotification])

  const hideModal = useCallback(() => modalRef.current?.hide(), [])

  useEffect(() => {
    if (tourneyNotification.messageId) {
      timeoutRef.current = setTimeout(hideModal, duration)
    }
  }, [tourneyNotification])

  if (!tourneyNotification.isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={modalRef}
      tag="ToasterNotification"
      slideDirection="top"
      backdropColor={colors.palette.transparent}
      contentContainerStyle={styles.ContentContainer}
      containerStyle={styles.ModalContainerStyle}
      isVisible={tourneyNotification.isVisible}
      showHeader={false}
      enableSwipe
      onModalHide={onModalHide}
      onBackdropPress={hideModal}
      modalStyle={styles.ModalStyle}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.5 }}
    >
      <CustomImage style={[styles.HeaderImageStyle, themeStyles.headerImageStyle]} source={themeStyles.headerImageUrl} />
      <CustomImageBackground
        source={themeStyles.backgroundImageUrl}
        style={[styles.NotificationContent, themeStyles.containerStyle]}
        resizeMode='stretch'
      >
        {themeStyles?.genderImageUrl && (
          <CustomImage source={themeStyles.genderImageUrl} style={[styles.GenderImage, themeStyles.genderImageStyle]} />
        )}
        <CustomView style={styles.LeftImageWrapper}>
          <CustomImage style={styles.LeftImage} source={{uri: tourneyNotification.titleImageUrl}} />
        </CustomView>
        <CustomView style={styles.ContentWrapper}>
          <CustomText style={[styles.HeaderText, themeStyles.titleTextStyle]} numberOfLines={1}>
            {tourneyNotification?.title}
          </CustomText>
          <CustomText style={[styles.Description, themeStyles.descriptionTextStyle]} numberOfLines={2}>
            {tourneyNotification?.description}
          </CustomText>
        </CustomView>
        {!isOnTable && (
          <CustomPressable
            hitSlop={styles.IconHitSlop}
            onPress={() => {
              deeplinkNavigate(tourneyNotification?.redirectionParams)
            }}
            style={styles.RightIconWrapper}
          >
            <Icon style={styles.RightIcon} color={colors.palette.white} size={20} name="ios-arrow-forward" />
          </CustomPressable>
        )}
      </CustomImageBackground>
    </SwipeModal>
  )
})
