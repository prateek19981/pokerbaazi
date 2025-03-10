import { ModalAnimation, ModalType, SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView, Icon } from '@components'
import { colors } from '@theme'
import { useRef, useCallback, useEffect, useMemo } from 'react'
import { GameLobbyUtils, getTourneyNotificationImage } from '@utils'
import { styles } from './tourney-notification.style'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { getImage } from '@assets'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { OpenTableType } from 'app/types/table'

const tableScreens = ['PokerTableMain']

export interface TourneyNotificationType {
  title: string
  description: string
  notification_trigger_time: string
  isNPCNotification?: boolean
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
  npcNotificationParams: {
    table: PokerTableView
    npcUserId: number
    toastDuration: number
  }
  isVisible: boolean
}

export const TourneyNotification = observer(() => {
  const modalRef = useRef<SwipeModalRef>(null)
  const store = useStores()
  const timeoutRef = useRef<any>(null)

  const currentRoute = store.NavigationState.currentRouteName
  const tourneyNotification = store.ToasterStore.tourneyNotification
  const { theme } = store.AppStaticConfigStore.tourneyNotificationConfig
  const isOnTable = tableScreens.includes(currentRoute)

  const getTheme = (themeId: number) => {
    const category = isOnTable ? theme?.table : theme?.default
    return {
      themeStyles: category?.themes?.[themeId] || category?.themes?.[1],
      duration: category?.displayTime
    }
  }
  const { themeStyles, duration } = useMemo(() => getTheme(tourneyNotification?.themeId), [tourneyNotification?.themeId])

  const toastDuration = tourneyNotification?.npcNotificationParams?.toastDuration ?? duration

  const onModalHide = useCallback(() => {
    timeoutRef.current && clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    store.ToasterStore.hideTourneyNotification()
  }, [tourneyNotification])

  const hideModal = useCallback(() => modalRef.current?.hide(), [])

  useEffect(() => {
    if (tourneyNotification.messageId) {
      timeoutRef.current = setTimeout(hideModal, toastDuration)
    }
    return (): void => {
      timeoutRef.current && clearTimeout(timeoutRef.current)
    }
  }, [tourneyNotification])

  if (!tourneyNotification.isVisible) {
    return null
  }

  const handlePress = async (): Promise<void> => {
    const { isNPCNotification, npcNotificationParams } = tourneyNotification

    if (isNPCNotification && npcNotificationParams?.table && npcNotificationParams?.npcUserId) {
      const table = npcNotificationParams.table as PokerTableView
      const data = await table?.c?.getTourneyDetails(table?.tourneyId, table?.gameType)
      const playerEntriesList = data?.data?.playerEntriesList ?? []
      const player = playerEntriesList.find(p => p?.userId == npcNotificationParams?.npcUserId)
      if (player?.tableId) {
        const result = await (table as PokerTableView)?.c?.spectateTourneyTable(Number(player.tableId), 2, store.AuthStore.userNickname)
        GameLobbyUtils.navigateToTableNavigator([result.data] as OpenTableType[])
      }
    }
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
      {tourneyNotification.isNPCNotification
        ? (
          <CustomImage style={[styles.NpcBadgeStyle, themeStyles.headerImageStyle]} resizeMode="contain" source={getImage('npc_badge')} />
        )
        : (
          <CustomImage style={[styles.HeaderImageStyle, themeStyles.headerImageStyle]} source={getImage(themeStyles.headerImageKey)} />
        )}

      <CustomImageBackground
        source={getImage(themeStyles.backgroundImageKey)}
        style={[styles.NotificationContent, themeStyles.containerStyle]}
        resizeMode="stretch"
      >
        {themeStyles?.genderImageKey && (
          <CustomImage source={getImage(themeStyles.genderImageKey)} style={[styles.GenderImage, themeStyles.genderImageStyle]} />
        )}
        {tourneyNotification?.isNPCNotification
          ? (
            <CustomImage style={styles.LeftImage} source={getImage('npc_trophy')} resizeMode="contain" />
          )
          : (
            <CustomView style={styles.LeftImageWrapper}>
              <CustomImage style={styles.LeftImage} source={getTourneyNotificationImage(tourneyNotification.messageId)} />
            </CustomView>
          )}

        <CustomView style={styles.ContentWrapper}>
          <CustomText style={[styles.HeaderText, themeStyles.titleTextStyle]} numberOfLines={1}>
            {tourneyNotification?.title}
          </CustomText>
          <CustomText style={[styles.Description, themeStyles.descriptionTextStyle]} numberOfLines={2}>
            {tourneyNotification?.description}
          </CustomText>
        </CustomView>
        {tourneyNotification?.isNPCNotification && <CustomPressable hitSlop={styles.IconHitSlop} onPress={handlePress} style={styles.RightIconWrapper}>
          <Icon style={styles.RightIcon} color={colors.palette.white} size={20} name="ios-arrow-forward" />
        </CustomPressable>}
      </CustomImageBackground>
    </SwipeModal>
  )
})
