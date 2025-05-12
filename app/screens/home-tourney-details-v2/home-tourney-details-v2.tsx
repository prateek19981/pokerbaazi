import { SVGS } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData, ITicketsData, IUserTourneyStatus, translate as cTranslate } from '@baazi-games/connector-services'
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
import {
  COIN_TYPE,
  GameVariants,
  LOBBY_TYPE,
  TOURNEY_DETAILS_STATUS,
  TOURNEY_LIST_STATUS,
  TourneyDetailsPresets,
  TourneyDetailsTabName
} from '@constants'
import { useStores } from '@models'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { Logger } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { deeplinkNavigate, images, RootNavigation, REDIRECTION_TYPE, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InteractionManager, Pressable, View } from 'react-native'
import { ICreateTourneyNGE, TTourneyDetailsV2Type } from '../../models/home-tourney-v2'
import { TOURNEY_REQUESTS, TTourneyRequestsReturnType } from '../../models/home-tourney-v2/tourney-details'
import { HomeTourneyDetailsTopNavigatorV2 } from '../../navigation/home-tourney-details-navigator-v2'
import { HomeTourneyDetailsWrapperProps } from '../home-tourney-details/home-tourney-details-wrapper.props'
import { useGetTourneyMetaFromId, useParentSattyListGraphQL } from '../home-tourney/use-tourney-list'

import { PokerModalCommon, PokerModalCommonRef } from '../poker-tables/poker-modals/poker-modal-common/poker-modal-common'
import { Footer, Loader, TourneyRegistrationModal, TourneyRegistrationModalRef } from './components'
import { makeStyles } from './home-tourney-details-v2.styles'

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

export interface IRegFeedback {
  buttons: Array<{ label: string; handler: () => void }>
  message: string
  header: string
}

export const HomeTourneyDetailsV2: React.FunctionComponent<HomeTourneyDetailsWrapperProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { tourney, goBackRoute, goBackRouteParams } = props.route.params
  const navigation = useNavigation()
  const store = useStores()

  const commonModal = useRef<PokerModalCommonRef>(null)
  const tourneyDetailsModalRef = useRef<TourneyRegistrationModalRef>(null)
  const unsubscribeBalance = useRef<FunctionType | null>(null)

  const screenId = useMemo(() => `tourney-details-v2-screen-${Date.now()}`, [])

  const metaDetailPresent = !!(tourney.serverUrl && tourney.lobbyName)
  const { fetchingMeta, metaError, fetchMetaData, tournament } = useGetTourneyMetaFromId(tourney?.tourneyId, metaDetailPresent)

  const tourneyDetails: TTourneyDetailsV2Type | null = useMemo((): TTourneyDetailsV2Type | null => {
    if (!tourney?.serverUrl) return null
    return store.HomeTourneyDetailsV2.createTourney(screenId, {
      serverUrl: tourney.serverUrl || '',
      lobbyName: tourney.lobbyName || ''
    } as ICreateTourneyNGE)
  }, [tourney.serverUrl, tourney.lobbyName, screenId])

  const { isSuccess, regMessage = '' } = tourneyDetails || ({} as TTourneyDetailsV2Type)

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const {
    tournamentStatus = 0,
    isPromoBalanceAllowed = true,
    tourneyDesc = '',
    isTourneyOnBreak = false,
    registerCoinTypes = [],
    totalBuyin = 0
  } = dynamicLobbyData

  const userTournamentStatusData: IUserTourneyStatus = tourneyDetails?.userTourneyStatusData
    ? (tourneyDetails.userTourneyStatusData as IUserTourneyStatus)
    : ({} as unknown as IUserTourneyStatus)

  const { userTournamentStatus = -1 } = userTournamentStatusData

  const tourneyTickets: ITicketsData[] | undefined = tourneyDetails?.tourneyTickets
    ? (tourneyDetails.tourneyTickets as ITicketsData[])
    : undefined

  const parentTourney: TourneyType | undefined = tourneyDetails?.parentTourney || undefined

  const [fetching, setFetching] = useState<boolean>(true)

  const shouldShowTicketAvailability: boolean =
    !!tourneyTickets?.length && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(userTournamentStatus)

  const { showSatelliteNudge } = store.HomeTourneysDetails
  const showMainSatelliteNudge = !!parentTourney && showSatelliteNudge

  const buttonDisabled = [
    TOURNEY_DETAILS_STATUS.ANNOUNCED,
    TOURNEY_DETAILS_STATUS.FINISHED,
    TOURNEY_DETAILS_STATUS.ALLOTING_SEAT,
    TOURNEY_DETAILS_STATUS.SEATING,
    TOURNEY_DETAILS_STATUS.CANCELLED,
    TOURNEY_DETAILS_STATUS.REGISTERED,
    TOURNEY_DETAILS_STATUS.TICKET_UNAVAILABLE
  ].includes(userTournamentStatus)
  const canUserRegister = [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG, TOURNEY_DETAILS_STATUS.BUY_CHIPS].includes(
    userTournamentStatus
  )

  const buttonDetails = TourneyDetailsPresets[userTournamentStatus]

  const getTourneyDetails = useCallback(async (requests: TOURNEY_REQUESTS[] = [TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA, TOURNEY_REQUESTS.USER_TOURNEY_STATUS], forceFetch: boolean = false) => {
    Logger.info('REQUESTS ====>', { requests })
    if (requests?.length) {
      const promiseRequests: TTourneyRequestsReturnType = []
      requests.forEach((request: TOURNEY_REQUESTS) => {
        if (request === TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA) {
          promiseRequests.push(new Promise((resolve) => tourneyDetails?.getDynamicLobbyData(forceFetch).then(resolve)))
        } else if (request === TOURNEY_REQUESTS.RANK_LIST) {
          promiseRequests.push(new Promise((resolve) => tourneyDetails?.getRankListNew(forceFetch).then(resolve)))
        } else if (request === TOURNEY_REQUESTS.TABLES_LIST) {
          promiseRequests.push(new Promise((resolve) => tourneyDetails?.getTableListNew(forceFetch).then(resolve)))
        } else if (request === TOURNEY_REQUESTS.PRIZE_LIST) {
          promiseRequests.push(new Promise((resolve) => tourneyDetails?.getPrizeListNew(forceFetch).then(resolve)))
        } else if (request === TOURNEY_REQUESTS.WINNER_LIST) {
          promiseRequests.push(new Promise((resolve) => tourneyDetails?.getWinnerListNew(forceFetch).then(resolve)))
        } else if (request === TOURNEY_REQUESTS.USER_TOURNEY_STATUS) {
          promiseRequests.push(new Promise((resolve) => tourneyDetails?.getUserTourneyStatus().then(resolve)))
        }
      })
      await Promise.all(promiseRequests)
      setFetching(false)
    }
  }, [tourneyDetails])

  const onGraphQLQueryError = useRef(() => {
    Logger.error('HomeTourneyDetailsV2::onGraphQLQueryError', new Error('Error in fetching tourney listing from tourney details'))
  }).current

  const { fetchParentSattyData } = useParentSattyListGraphQL(tourney.tourneyId, tourneyDetails, onGraphQLQueryError)

  useFocusEffect(
    useCallback(() => {
      if (tourneyDetails?.serverUrl) {
        getTourneyDetails()
        tourneyDetails?.getTourneyTickets?.()
        fetchParentSattyData()
      }
      return (): void => {
        unsubscribeBalance.current?.()
      }
    }, [tourneyDetails?.serverUrl])
  )

  useEffect(() => {
    if (tournament?.serverUrl) {
      RootNavigation.setParams({tourney: {...tourney, ...tournament }} as never)
    }
  }, [tournament])

  const closeCommonModal = useCallback((): void => {
    tourneyDetails?.resetRegMessage()
    commonModal.current?.hide()
  }, [tourneyDetails])

  const [regFeedback, setRegFeedback] = useState<IRegFeedback>({
    buttons: [{ label: 'Okay', handler: closeCommonModal }],
    message: regMessage,
    header: 'Info'
  })

  useEffect(() => {
    if (regMessage) {
      commonModal.current?.show({ ...regFeedback, message: regMessage })
      setRegFeedback({ ...regFeedback, message: regMessage })
    }
  }, [regMessage])

  const sendFirebaseEvent = (eventName: string): void => {
    trackCustomEventFirebase(eventName, store.AuthStore, {
      screenName: store.NavigationState.currentRouteName || '',
      gameType: GameVariants[tourney.gameId] || GameVariants[tourney.gameType],
      listType: LOBBY_TYPE[tourney.lobbyId] || tourney?.listType || '',
      isLateReg: userTournamentStatus === TOURNEY_DETAILS_STATUS.LATE_REG
    })
    tourneyDetailsModalRef.current?.show()
  }

  const openTableWithRoomId = useCallback((roomId?: string): void => {
    tourneyDetails?.openTableWithRoomId(roomId)
  }, [tourneyDetails])

  const openTableWithUserId = useCallback(async (userId: number): Promise<void> => {
    await tourneyDetails?.openTableWithUserId(userId)
  }, [tourneyDetails])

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

  const onButtonPress = useCallback(() => {
    if (!userTournamentStatus) {
      return
    }
    switch (userTournamentStatus) {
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
        tourneyDetails?.joinMyTable()
        break
      }
      case TOURNEY_DETAILS_STATUS.OBSERVE_TABLE: {
        openTableWithRoomId()
        break
      }
      case TOURNEY_DETAILS_STATUS.BUY_CHIPS: {
        navigation.navigate('CashierAddCash', {
          goBackRoute: 'HomeTourneyDetailsV2',
          goBackRouteParams: { tourney: { ...tourney }, goBackRoute: 'HomeTourney' }
        })
        break
      }
    }
  }, [userTournamentStatus, tourneyDetails])

  useEffect(
    () => (): void => {
      store.HomeTourneyDetailsV2.removeTourney(tourney, screenId)
    },
    []
  )

  const onTabPress = useCallback((tabName: TourneyDetailsTabName) => {
    switch (tabName) {
      case TourneyDetailsTabName.EntriesTab: {
        const tourneyRequests: TOURNEY_REQUESTS[] = [TOURNEY_REQUESTS.RANK_LIST, TOURNEY_REQUESTS.PRIZE_LIST]
        if (tournamentStatus === TOURNEY_LIST_STATUS.FINISHED) {
          tourneyRequests.push(TOURNEY_REQUESTS.WINNER_LIST)
        }
        getTourneyDetails(tourneyRequests)
        break
      }
      case TourneyDetailsTabName.TablesTab: {
        if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)) {
          getTourneyDetails([TOURNEY_REQUESTS.TABLES_LIST])
        }
        break
      }
      case TourneyDetailsTabName.PrizeTab:
        getTourneyDetails([TOURNEY_REQUESTS.PRIZE_LIST])
        break
      case TourneyDetailsTabName.DetailsTab:
        getTourneyDetails([TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA])
        break
      case TourneyDetailsTabName.QualifiersTab:
      case TourneyDetailsTabName.SatellitesTab:
        // TODO: Is anything required here ?
        break
      default:
        break
    }
  }, [getTourneyDetails, tournamentStatus])

  const onRetryPress = useRef(async () => {
    setFetching(true)
    await fetchMetaData()
    await getTourneyDetails([TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA, TOURNEY_REQUESTS.USER_TOURNEY_STATUS], true)
    setFetching(false)
  }).current

  const onRevertPokerBreak = React.useCallback(() => {
    navigation.navigate('PokerBreak', {
      tabName: 'Self Exclusion'
    })
  }, [navigation])

  const onChatPress = useRef(() => {
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }).current

  const returnToLobby = useRef(() => {
    navigation.dispatch(StackActions.replace('HomeTourney'))
  }).current

  return (
    <>
      <TourneyRegistrationModal ref={tourneyDetailsModalRef} tourneyDetails={tourneyDetails} />
      <View style={styles.Container}>
        <ScreenHeader
          centerComponent={<HeaderCenterComponent tourneyName={tourney?.tourneyName} tourneyShortName={tourney?.tourneyShortName} />}
          rightComponent={
            <HeaderRightComponent
              tourneyDescription={tourneyDesc}
              tourneyName={tourney?.tourneyName}
              tourneyShortName={tourney?.tourneyShortName}
            />
          }
          onBackButtonPress={onBackButtonPress}
        />
        {metaError ? (
          <GenericErrorLottie
            title={cTranslate('tourney.tourneyMetaNA')}
            lottieSource={images.image_no_results}
            actionText={cTranslate('tourney.tourneyMetaNaCta')}
            onPress={returnToLobby}
            isLottie={false}
            isImage={true}
          />
        ) : fetching || fetchingMeta ? (
          <Loader />
        ) : isSuccess ? (
          <>
            <HomeTourneyDetailsTopNavigatorV2
              showMainSatelliteNudge={showMainSatelliteNudge}
              tourneyDetails={tourneyDetails}
              openTableWithRoomId={openTableWithRoomId}
              openTableWithUserId={openTableWithUserId}
              onTabPress={onTabPress}
              {...props}
            />
            {store?.AppStateStore?.isPokerBreakEnabled || store?.AppStateStore?.isAccountBlocked ? (
              <>
                {store?.AppStateStore?.isAccountBlocked ? (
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
                ) : (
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
                )}
              </>
            ) : null}
            <Footer
              shouldShowTicketAvailability={shouldShowTicketAvailability}
              buttonDetails={buttonDetails}
              onButtonPress={onButtonPress}
              buttonDisabled={buttonDisabled}
              canUserRegister={canUserRegister}
              isUserError={store?.AppStateStore?.isPokerBreakEnabled || store?.AppStateStore?.isAccountBlocked}
              isBonusChipsAllowed={isPromoBalanceAllowed}
              isBreak={isTourneyOnBreak}
              buyIn={totalBuyin}
              showMainSatelliteNudge={showMainSatelliteNudge}
              isTicketOnly={registerCoinTypes?.length === 1 && registerCoinTypes[0] === COIN_TYPE.TICKET}
            />
          </>
        ) : (
          <GenericErrorLottie
            title={translate('pokerTable.miniTourneyFailed')}
            lottieSource={images.image_no_results}
            actionText={'Retry'}
            onPress={onRetryPress}
            isLottie={false}
            isImage={true}
          />
        )}
        <PokerModalCommon ref={commonModal} />
      </View>
    </>
  )
})
