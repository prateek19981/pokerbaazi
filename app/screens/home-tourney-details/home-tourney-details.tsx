import {
  CustomFastText,
  CustomPressable,
  CustomText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  IconHeader,
  ReactNativeModal,
  ScreenHeader
} from '@components'
import { GameVariants, LOBBY_TYPE, SnackbarStatus, TOURNEY_DETAILS_STATUS, TourneyDetailsPresets } from '@constants'
import { useStores } from '@models'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { deeplinkNavigate, GameLobbyUtils, images, REDIRECTION_TYPE, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InteractionManager, Pressable, View } from 'react-native'
import { ICreateTourneyNGE, TourneyDetailsType } from '../../models/home-tourney-v2'

import { HomeTourneyDetailsTopNavigator, TourneyDetailsTabName } from '../../navigation/home-tourney-details-navigator'
import { PokerModalCommon, PokerModalCommonRef } from '../poker-tables/poker-modals/poker-modal-common/poker-modal-common'
import { TourneyRegistrationModal, TourneyRegistrationModalRef, Footer, Loader } from './components'

import { SVGS } from '@assets'
import { makeStyles } from './home-tourney-details.styles'

export interface HomeTourneyDetailsProps {
  route: {
    params: {
      tourney: TourneyType
      initialTabName?: TourneyDetailsTabName
      goBackRoute: string
      goBackRouteParams: ObjectType
    }
  }
}

interface HeaderCenterComponentProps {
  tourneyName?: string
  tourneyShortName?: string
}

const HeaderCenterComponent: FunctionComponent<HeaderCenterComponentProps> = memo((props) => {
  const { tourneyName = '', tourneyShortName = '' } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (!tourneyName && !tourneyShortName) {
    return null
  }

  return (
    <View style={styles.CenterComponent}>
      <CustomFastText numberOfLines={1} style={[styles.HeaderTitleText, tourneyName?.length > 34 && styles.HeaderTitleTextSmall]}>
        {tourneyShortName || tourneyName}
      </CustomFastText>
    </View>
  )
})

interface HeaderRightComponentProps {
  tourneyName?: string
  tourneyShortName?: string
  tourneyDescription?: string
}

const HeaderRightComponent: React.FunctionComponent<HeaderRightComponentProps> = (props) => {
  const { tourneyName = '', tourneyShortName = '', tourneyDescription = '' } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isToolTipVisible, setToolTipVisible] = useState<boolean>(false)

  const showToolTip = useRef(() => {
    setToolTipVisible(true)
  }).current

  const hideToolTip = useRef(() => {
    setToolTipVisible(false)
  }).current

  const DescriptionModal = (): JSX.Element | null =>
    isToolTipVisible
      ? (
        <ReactNativeModal
          isVisible={true}
          onBackdropPress={hideToolTip}
          animationOutTiming={0}
          animationInTiming={300}
          animationIn={'fadeIn'}
          backdropColor={colors.palette.transparent}
          useNativeDriver={true}
        >
          <CustomPressable animated={false} useRn={false} style={styles.ToolTipContainer} onPress={hideToolTip}>
            <View style={styles.ToolTipArrow} />
            <View style={styles.ToolTipContentContainer}>
              <CustomFastText style={styles.TourneyDetailNameText}>{tourneyShortName || tourneyName}</CustomFastText>
              <CustomFastText style={styles.TourneyDetailText}>{tourneyDescription}</CustomFastText>
            </View>
          </CustomPressable>
        </ReactNativeModal>
      )
      : null

  if (!tourneyDescription) {
    return null
  }

  return (
    <>
      <CustomTouchableOpacity onPress={showToolTip}>
        <IconHeader icon="header-question" color={colors.palette.white} size={24} style={styles.IconQuestion} />
      </CustomTouchableOpacity>
      <DescriptionModal />
    </>
  )
}

export const HomeTourneyDetails: React.FunctionComponent<HomeTourneyDetailsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { tourney, goBackRoute, goBackRouteParams } = props.route.params
  const navigation = useNavigation()
  const store = useStores()

  const commonModal = useRef<PokerModalCommonRef>(null)
  const tourneyDetailsModalRef = useRef<TourneyRegistrationModalRef>(null)

  const unsubscribeBalance = useRef<FunctionType | null>(null)

  const screenId = useMemo(() => `tourney-details-screen-${Date.now()}`, [])

  const { isNGE = false } = tourney

  let tourneyDetails: TourneyDetailsType
  if (isNGE) {
    const createTourneyNGE: ICreateTourneyNGE = {
      serverUrl: tourney.serverUrl || '',
      lobbyName: tourney.lobbyName || ''
    }
    tourneyDetails = store.HomeTourneyDetailsV2.createTourney(screenId, createTourneyNGE)
  } else {
    tourneyDetails = store.HomeTourneysDetails.createTourney(screenId, tourney)
  }

  const {
    tourneyStatus,
    buyIn,
    isUserRegistered,
    description,
    ticketAvailable,
    tourneyCoinType,
    success,
    isBonusChipsAllowed,
    isSng,
    isTourneyOnBreak = false,
    parentTourneyDetails = [],
    userBustOut = false
  } = tourneyDetails || {}

  const [isFetchingData, setFetchingData] = useState(true)

  const shouldShowTicketAvailability =
    ticketAvailable && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(tourneyStatus)

  const { showSatelliteNudge } = store.HomeTourneysDetails
  const showMainSatelliteNudge = parentTourneyDetails?.[0] && showSatelliteNudge

  const buttonDisabled = [
    TOURNEY_DETAILS_STATUS.ANNOUNCED,
    TOURNEY_DETAILS_STATUS.FINISHED,
    TOURNEY_DETAILS_STATUS.ALLOTING_SEAT,
    TOURNEY_DETAILS_STATUS.SEATING,
    TOURNEY_DETAILS_STATUS.CANCELLED,
    TOURNEY_DETAILS_STATUS.REGISTERED,
    TOURNEY_DETAILS_STATUS.TICKET_UNAVAILABLE
  ].includes(tourneyStatus)
  const canUserRegister = [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG, TOURNEY_DETAILS_STATUS.BUY_CHIPS].includes(tourneyStatus)

  const buttonDetails = TourneyDetailsPresets[tourneyStatus]

  const getTourneyDetails = useRef(async () => {
    setFetchingData(true)
    await tourneyDetails.getTourneyDetails()
    setFetchingData(false)
  }).current

  useFocusEffect(
    useCallback(() => {
      const userBalanceHandler = async (): Promise<void> => {
        if (!unsubscribeBalance.current) {
          unsubscribeBalance.current = await store.AuthStore.getUserBalance()
        }
      }
      !isNGE && userBalanceHandler()
      getTourneyDetails()
      return (): void => {
        unsubscribeBalance.current?.()
      }
    }, [])
  )

  const closeCommonModal = (): void => {
    tourneyDetails.resetRegMessage()
    commonModal.current?.hide()
  }

  const [regFeedback, setRegFeedback] = useState({
    buttons: [{ label: 'Okay', handler: closeCommonModal }],
    message: tourneyDetails.regMessage,
    header: 'Info'
  })

  useEffect(() => {
    if (tourneyDetails.regMessage) {
      commonModal.current?.show({ ...regFeedback, message: tourneyDetails.regMessage })
      setRegFeedback({ ...regFeedback, message: tourneyDetails.regMessage })
    }
  }, [tourneyDetails.regMessage])

  const navigateToTableNavigator = (table?): void => {
    if (isNGE) {
      GameLobbyUtils.navigateToTableNavigator([table], true)
    } else {
      const openTableIds = [
        table && {
          id: table.id,
          roomId: table.roomId,
          serverId: table.serverId,
          tourneyId: table.tourneyId,
          gameType: table.gameId,
          lobbyId: table.lobbyId,
          serverUrl: table.serverUrl,
          gameId: table.gameId,
          gameTitle: table.gameId ? GameVariants[table.gameId].toUpperCase() : '',
          numberOfSeats: table.numberOfSeats
        }
      ]
      GameLobbyUtils.navigateToTableNavigator(openTableIds, true)
    }
  }

  const sendFirebaseEvent = (eventName: string): void => {
    trackCustomEventFirebase(eventName, store.AuthStore, {
      screenName: store.NavigationState.currentRouteName || '',
      gameType: GameVariants[tourney.gameId] || GameVariants[tourney.gameType],
      listType: LOBBY_TYPE[tourney.lobbyId] || tourney?.listType || '',
      isLateReg: tourneyStatus === TOURNEY_DETAILS_STATUS.LATE_REG
    })
    tourneyDetailsModalRef.current?.show()
  }

  const openTable = useRef(async (tableId?: string): Promise<void> => {
    const openTablesRoomIds = store.PokerTables.openTablesRoomIds
    const tableInfo = await tourneyDetails.observeTable(tableId, store.AuthStore.userNickname)
    const isOpenTable = openTablesRoomIds?.includes(tableInfo?.roomId)

    if (tableInfo && (store.PokerTables.canJoinTables || isOpenTable)) {
      navigateToTableNavigator(tableInfo)
    } else {
      GameLobbyUtils.showAlert()
    }
  }).current

  const onBackButtonPress = useRef(() => {
    if (goBackRoute) {
      navigation.dispatch(StackActions.popToTop())
      InteractionManager.runAfterInteractions(() => {
        navigation.navigate(goBackRoute, goBackRouteParams)
      })
    } else {
      navigation.goBack()
    }
  }).current

  const onButtonPress = useCallback(async () => {
    if (!tourneyStatus) {
      return
    }
    switch (tourneyStatus) {
      case TOURNEY_DETAILS_STATUS.REGISTER:
      case TOURNEY_DETAILS_STATUS.LATE_REG: {
        sendFirebaseEvent(TRACK_EVENTS.TOUR_REGISTER_CLICK)
        break
      }

      case TOURNEY_DETAILS_STATUS.UNREGISTER: {
        sendFirebaseEvent(TRACK_EVENTS.TOUR_UNREGISTER_CLICK)
        break
      }

      case TOURNEY_DETAILS_STATUS.JOIN_MY_TABLE: {
        if (!isNGE) {
          const openTablesRoomIds = store.PokerTables.openTablesRoomIds
          const tableInfo = await tourneyDetails.joinMyTable(tourney.gameType, store.AuthStore.userNickname)
          if (tableInfo) {
            const isOpenTable = openTablesRoomIds?.includes(tableInfo?.roomId)
            if (store.PokerTables.canJoinTables || isOpenTable) {
              navigateToTableNavigator(tableInfo)
            } else {
              GameLobbyUtils.showAlert()
            }
          } else {

            store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'tourney.somethingWentWrong' })
          }
        } else {
          tourneyDetails.joinMyTable()
        }
        break
      }
      case TOURNEY_DETAILS_STATUS.OBSERVE_TABLE: {
        openTable()

        break
      }
      case TOURNEY_DETAILS_STATUS.BUY_CHIPS: {
        navigation.navigate('CashierAddCash', {
          goBackRoute: 'HomeTourneyDetails',
          goBackRouteParams: { tourney: { ...tourney }, goBackRoute: isSng ? 'HomeSitAndGo' : 'HomeTourney' }
        })
        break
      }
    }
  }, [tourneyStatus])

  useEffect(() => {
    if (tourney && store.isLobbyConnected && !isNGE) {
      getTourneyDetails()
    }
  }, [tourney, store.isLobbyConnected])

  useEffect(() => (): void => {
    const HomeTourneysDetails = isNGE ? store.HomeTourneyDetailsV2 : store.HomeTourneysDetails
    HomeTourneysDetails.removeTourney(tourney, screenId)
  }, [])

  const onTabPress = useRef((tabName) => {
    switch (tabName) {
      case 'Entries':
        tourneyDetails.getRankList()
        tourneyDetails.getWinnerList()
        break
      case 'Tables':
        tourneyDetails.getTableList()
        break
      case 'Prize':
        tourneyDetails.getPrizeList()
        break
      default:
        tourneyDetails.getTourneyDetails()
        break
    }
  }).current

  const onRevertPokerBreak = React.useCallback(() => {
    navigation.navigate('PokerBreak', {
      tabName: 'Self Exclusion'
    })

  }, [navigation])

  const onChatPress = useCallback(() => {
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }, [])

  return (
    <>
      <TourneyRegistrationModal
        ref={tourneyDetailsModalRef}
        tourney={tourney}
        tourneyDetails={tourneyDetails}
        buyIn={buyIn}
        isUserRegistered={isUserRegistered}
        userBustOut={userBustOut}
        ticketAvailable={ticketAvailable}
        tourneyCoinType={tourneyCoinType}
        showPromoBalanceText={canUserRegister && !isBonusChipsAllowed}
      />
      <View style={styles.Container}>
        <ScreenHeader
          centerComponent={<HeaderCenterComponent tourneyName={tourney?.tourneyName} tourneyShortName={tourney?.tourneyShortName} />}
          rightComponent={
            <HeaderRightComponent
              tourneyDescription={description}
              tourneyName={tourney?.tourneyName}
              tourneyShortName={tourney?.tourneyShortName}
            />
          }
          onBackButtonPress={onBackButtonPress}
        />
        {isFetchingData
          ? (
            <Loader />
          )
          : success
            ? (
              <>
                <HomeTourneyDetailsTopNavigator
                  showMainSatelliteNudge={showMainSatelliteNudge}
                  tourneyDetails={tourneyDetails}
                  openTable={openTable}
                  onTabPress={onTabPress}
                  {...props}
                />
                {store?.AppStateStore?.isPokerBreakEnabled || store?.AppStateStore?.isAccountBlocked
                  ? (

                    <>
                      {
                        store?.AppStateStore?.isAccountBlocked
                          ? (
                            <Pressable style={styles.PokerBreakContainer} onPress={onChatPress}>
                              <View style={styles.FlexRow}>
                                <SVGS.AccountBlockSmall />
                                <CustomText style={styles.PokerBreakTagline}>Your Account is blocked. </CustomText>
                              </View>
                              <View style={styles.FlexRow}>
                                <CustomText style={styles.PokerBreakTime}>Get Help</CustomText>
                                <SVGS.RightIcon />
                              </View>
                            </Pressable>
                          )
                          : (
                            <Pressable style={styles.PokerBreakContainer} onPress={onRevertPokerBreak}>
                              <View style={styles.FlexRow}>
                                <SVGS.PokerBreakSmall />
                                <CustomText style={styles.PokerBreakTagline}>Poker Break ends in</CustomText>
                              </View>
                              <View style={styles.FlexRow}>
                                <CustomText style={styles.PokerBreakTime}>{store?.AppStateStore?.pokerBreakDate}</CustomText>
                                <SVGS.RightIcon />
                              </View>
                            </Pressable>
                          )
                      }

                    </>
                  )
                  : null}
                <Footer
                  shouldShowTicketAvailability={shouldShowTicketAvailability}
                  buttonDetails={buttonDetails}
                  onButtonPress={onButtonPress}
                  buttonDisabled={buttonDisabled}
                  canUserRegister={canUserRegister}
                  isUserError={store?.AppStateStore?.isPokerBreakEnabled || store?.AppStateStore?.isAccountBlocked}
                  isBonusChipsAllowed={isBonusChipsAllowed}
                  isBreak={isTourneyOnBreak}
                  buyIn={buyIn}
                  showMainSatelliteNudge={showMainSatelliteNudge}
                />
              </>
            )
            : (
              <GenericErrorLottie
                title={translate('pokerTable.miniTourneyFailed')}
                lottieSource={images.image_no_results}
                actionText={'Retry'}
                onPress={getTourneyDetails}
                isLottie={false}
                isImage={true}
              />
            )}
        <PokerModalCommon ref={commonModal} />
      </View>
    </>
  )
})
