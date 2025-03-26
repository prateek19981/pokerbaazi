import { ITourneyDetails, IUserTourneyStatus } from '@baazi-games/connector-services'
import { Logger } from '@baazi-games/rn-services-logger'
import { CustomTouchableOpacity, GenericErrorLottie, IconHeader, ScreenHeader } from '@components'
import { COIN_TYPE, GameVariants, LOBBY_TYPE, TOURNEY_DETAILS_STATUS, TourneyDetailsPresets, TourneyDetailsTabName } from '@constants'
import { useStores } from '@models'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { ICreateTourneyNGE, TTourneyDetailsV2Type } from '../../models/home-tourney-v2'
import { TOURNEY_REQUESTS, TTourneyRequestsReturnType } from '../../models/home-tourney-v2/tourney-details'
import { HomeTourneyDetailsTopNavigatorV3 } from '../../navigation/home-tourney-details-navigator-v3'
import { HomeTourneyDetailsWrapperProps } from '../home-tourney-details/home-tourney-details-wrapper.props'

import { PokerModalCommon, PokerModalCommonRef } from '../poker-tables/poker-modals/poker-modal-common/poker-modal-common'
import { Footer, Loader, TourneyRegistrationModal, TourneyRegistrationModalRef } from './components'
import { PokerBreakContainer } from './components/poker-break-container/poker-break-container.tsx'
import { makeStyles } from './home-tourney-details-v3.styles'

export interface IRegFeedback {
  buttons: Array<{ label: string; handler: () => void }>
  message: string
  header: string
}

interface HeaderLeftComponentProps {
  onBackButtonPress: () => void
}

const HeaderLeftComponent: FC<HeaderLeftComponentProps> = memo((props) => {
  const { onBackButtonPress } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity onPress={onBackButtonPress}>
      <IconHeader onPress={onBackButtonPress} icon={'header-back'} size={34} color={colors.palette.white} style={styles.IconBack} />
    </CustomTouchableOpacity>
  )
})

export const HomeTourneyDetailsV3: FC<HomeTourneyDetailsWrapperProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { tourney, goBackRoute, goBackRouteParams } = props.route.params
  const navigation = useNavigation()
  const store = useStores()

  const commonModal = useRef<PokerModalCommonRef>(null)
  const tourneyDetailsModalRef = useRef<TourneyRegistrationModalRef>(null)
  const unsubscribeBalance = useRef<FunctionType | null>(null)

  const screenId = useMemo(() => `tourney-details-v2-screen-${Date.now()}`, [])

  const tourneyDetails: TTourneyDetailsV2Type = useMemo(
    (): TTourneyDetailsV2Type =>
      store.HomeTourneyDetailsV2.createTourney(screenId, {
        serverUrl: tourney.serverUrl || '',
        lobbyName: tourney.lobbyName || ''
      } as ICreateTourneyNGE),
    [tourney.serverUrl, tourney.lobbyName, screenId]
  )

  const { isSuccess, regMessage = '' } = tourneyDetails || ({} as TTourneyDetailsV2Type)

  const closeCommonModal = useRef((): void => {
    tourneyDetails?.resetRegMessage()
    commonModal.current?.hide()
  }).current

  const [regFeedback, setRegFeedback] = useState<IRegFeedback>({
    buttons: [{ label: 'Okay', handler: closeCommonModal }],
    message: regMessage,
    header: 'Info'
  })

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const userTournamentStatusData: IUserTourneyStatus = tourneyDetails?.userTourneyStatusData
    ? (tourneyDetails.userTourneyStatusData as IUserTourneyStatus)
    : ({} as unknown as IUserTourneyStatus)

  const { userTournamentStatus = -1, isUserRegistered = false, isUserBurstOut = false } = userTournamentStatusData

  const {
    ticketAvailable = false,
    isBonusChipsAllowed = false,
    buyIn = 0,
    isTourneyOnBreak = false,
    tourneyCoinType = COIN_TYPE.CASH
  } = tournamentDetails

  const [fetching, setFetching] = useState<boolean>(true)

  const shouldShowTicketAvailability =
    ticketAvailable && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(userTournamentStatus)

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

  const sendFirebaseEvent = (eventName: string): void => {
    trackCustomEventFirebase(eventName, store.AuthStore, {
      screenName: store.NavigationState.currentRouteName || '',
      gameType: GameVariants[tourney.gameId] || GameVariants[tourney.gameType],
      listType: LOBBY_TYPE[tourney.lobbyId] || tourney?.listType || '',
      isLateReg: userTournamentStatus === TOURNEY_DETAILS_STATUS.LATE_REG
    })
    tourneyDetailsModalRef.current?.show()
  }

  const openTableWithRoomId = useRef((roomId?: string): void => {
    tourneyDetails?.openTableWithRoomId(roomId)
  }).current

  const openTableWithUserId = useRef(async (userId: number): Promise<void> => {
    await tourneyDetails?.openTableWithUserId(userId)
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
  }, [userTournamentStatus])

  const getTourneyDetails = useRef(
    async (
      requests: TOURNEY_REQUESTS[] = [TOURNEY_REQUESTS.TOURNEY_DETAILS, TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA],
      forceFetch: boolean = false
    ) => {
      const startTimeStamp = Date.now()
      Logger.log('REQUESTS ====>', startTimeStamp, { requests })
      if (requests?.length) {
        const promiseRequests: TTourneyRequestsReturnType = []
        requests.forEach((request: TOURNEY_REQUESTS) => {
          if (request === TOURNEY_REQUESTS.TOURNEY_DETAILS) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getTourneyDetails(forceFetch).then(resolve)))
          } else if (request === TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getDynamicLobbyData(forceFetch).then(resolve)))
          } else if (request === TOURNEY_REQUESTS.RANK_LIST) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getRankListNew(forceFetch).then(resolve)))
          } else if (request === TOURNEY_REQUESTS.TABLES_LIST) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getTableListNew(forceFetch).then(resolve)))
          } else if (request === TOURNEY_REQUESTS.PRIZE_LIST) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getPrizeListNew(forceFetch).then(resolve)))
          } else if (request === TOURNEY_REQUESTS.WINNER_LIST) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getWinnerListNew(forceFetch).then(resolve)))
          }
        })
        await Promise.all(promiseRequests)
        setFetching(false)
      }
      Logger.log('REQUESTS ====>', Date.now(), { timeTaken: Date.now() - startTimeStamp })
    }
  ).current

  const onTabPress = useRef((tabName: TourneyDetailsTabName) => {
    Logger.info(`HomeTourneyDetailsV3::onTabPress - tabName - ${tabName}`)
    getTourneyDetails([TOURNEY_REQUESTS.TOURNEY_DETAILS, TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA])
  }).current

  useFocusEffect(
    useCallback(() => {
      getTourneyDetails()
      return (): void => {
        unsubscribeBalance.current?.()
      }
    }, [])
  )

  useEffect(() => {
    if (regMessage) {
      commonModal.current?.show({ ...regFeedback, message: regMessage })
      setRegFeedback({ ...regFeedback, message: regMessage })
    }
  }, [regMessage])

  useEffect(
    () => (): void => {
      store.HomeTourneyDetailsV2.removeTourney(tourney, screenId)
    },
    []
  )

  const onRetryPress = useRef(async () => {
    setFetching(true)
    await getTourneyDetails([TOURNEY_REQUESTS.TOURNEY_DETAILS, TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA], true)
    setFetching(false)
  }).current

  return (
    <>
      <TourneyRegistrationModal
        ref={tourneyDetailsModalRef}
        tourney={tourney}
        tourneyDetails={tourneyDetails}
        buyIn={buyIn}
        isUserRegistered={isUserRegistered}
        userBustOut={isUserBurstOut}
        ticketAvailable={ticketAvailable}
        showPromoBalanceText={canUserRegister && !isBonusChipsAllowed}
      />
      <View style={styles.Container}>
        <ScreenHeader
          onBackButtonPress={onBackButtonPress}
          containerStyle={styles.HeaderContainer}
          leftComponent={<HeaderLeftComponent onBackButtonPress={onBackButtonPress} />}
        />
        {fetching
          ? (
            <Loader />
          )
          : isSuccess
            ? (
              <>
                <HomeTourneyDetailsTopNavigatorV3
                  tourneyDetails={tourneyDetails}
                  openTableWithRoomId={openTableWithRoomId}
                  openTableWithUserId={openTableWithUserId}
                  onTabPress={onTabPress}
                  getTourneyDetails={getTourneyDetails}
                  headerLeftComponent={<HeaderLeftComponent onBackButtonPress={onBackButtonPress} />}
                  {...props}
                />
                <PokerBreakContainer />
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
                  isTicketOnly={tourneyCoinType === COIN_TYPE.TICKET}
                />
              </>
            )
            : (
              <GenericErrorLottie
                title={translate('pokerTable.miniTourneyFailed')}
                lottieSource={images.image_no_results}
                actionText={'Retry'}
                containerStyle={styles.ErrorStyle}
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
