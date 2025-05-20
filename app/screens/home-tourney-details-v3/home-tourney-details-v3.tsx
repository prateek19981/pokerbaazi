import {
  DEFAULT_DYNAMIC_DATA,
  IDynamicLobbyData,
  ITicketsData,
  ITourneySubscriptionData,
  IUserTourneyStatus,
  translate as cTranslate
} from '@baazi-games/connector-services'
import { Logger } from '@baazi-games/rn-services-logger'
import { CustomFastText, CustomTouchableOpacity, GenericErrorLottie, IconHeader, onPressInfo, PSLClaimModal, ScreenHeader } from '@components'
import {
  COIN_TYPE,
  GameVariants,
  ITourneyDetailsV3Tabs,
  LOBBY_TYPE,
  PSLHomeTabName,
  TOURNEY_DETAILS_STATUS,
  TOURNEY_LIST_STATUS,
  TourneyDetailsPresets,
  TourneyDetailsTabName
} from '@constants'
import { useStores } from '@models'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images, RootNavigation, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { ICreateTourneyNGE, TTourneyDetailsV2Type } from '../../models/home-tourney-v2'
import { TOURNEY_REQUESTS, TTourneyRequestsReturnType } from '../../models/home-tourney-v2/tourney-details'
import {
  getTourneyTabsInOrder,
  HomeTourneyDetailsTopNavigatorV3,
  TourneyDetailsTabs
} from '../../navigation/home-tourney-details-navigator-v3'
import { HomeTourneyDetailsWrapperProps } from '../home-tourney-details/home-tourney-details-wrapper.props'
import { useGetTourneyMetaFromId, useParentSattyListGraphQL } from '../home-tourney/use-tourney-list'
import { MSITE_PAGES } from '../m-site/m-site-pages'

import { PokerModalCommon, PokerModalCommonRef } from '../poker-tables/poker-modals/poker-modal-common/poker-modal-common'
import { Footer, Loader, TourneyRegistrationModal, TourneyRegistrationModalRef } from './components'
import { PokerBreakContainer } from './components/poker-break-container/poker-break-container'
import { makeStyles } from './home-tourney-details-v3.styles'
import { TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services/connector-sfs/constants'

const BUBBLE_PROTECTION_ID = 'BUBBLE_PROTECTION_INFO_POPUP'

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

const BubbleProtectionModal = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={styles.BubbleProtectionContainer}>
      <CustomFastText style={styles.BubbleProtectionText}>{'• Register early to activate Bubble Protection before the tournament begins'}</CustomFastText>
      <CustomFastText style={styles.BubbleProtectionText}>{'\n• If you bust during the bubble period, your buy-in (including fee) will be automatically refunded'}</CustomFastText>
    </View>
  )
}

const BubbleRefundModal = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={styles.BubbleProtectionContainer}>
      <CustomFastText style={styles.BubbleProtectionText}>{'This player was covered by Bubble Protection for bubbling out just before the paid places'}</CustomFastText>
    </View>
  )
}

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

  const [initialTab, setInitialTab] = useState<TourneyDetailsTabName | null>(null)
  const [tabs, setTabs] = useState<ITourneyDetailsV3Tabs[]>([...TourneyDetailsTabs])

  const metaDetailPresent = !!(tourney.serverUrl && tourney.lobbyName)
  const { fetchingMeta, metaError, fetchMetaData, tournament } = useGetTourneyMetaFromId(tourney?.tourneyId, metaDetailPresent)

  const tourneyDetails: TTourneyDetailsV2Type | null = useMemo((): TTourneyDetailsV2Type | null => {
    if (!tourney?.serverUrl) return null
    return store.HomeTourneyDetailsV2.createTourney(screenId, {
      serverUrl: tourney.serverUrl || '',
      lobbyName: tourney.lobbyName || ''
    } as ICreateTourneyNGE)
  }, [tourney.serverUrl, tourney.lobbyName, screenId])

  const { isSuccess, regMessage = '', userTourneyStatusLoading, userTourneyStatusError } = tourneyDetails || ({} as TTourneyDetailsV2Type)

  const closeCommonModal = useCallback((): void => {
    tourneyDetails?.resetRegMessage()
    commonModal.current?.hide()
  }, [tourneyDetails])

  const [regFeedback, setRegFeedback] = useState<IRegFeedback>({
    buttons: [{ label: 'Okay', handler: closeCommonModal }],
    message: regMessage,
    header: 'Info'
  })

  const tourneyTickets: ITicketsData[] | undefined = tourneyDetails?.tourneyTickets
    ? (tourneyDetails.tourneyTickets as ITicketsData[])
    : undefined

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const userTournamentStatusData: IUserTourneyStatus = tourneyDetails?.userTourneyStatusData
    ? (tourneyDetails.userTourneyStatusData as IUserTourneyStatus)
    : ({} as unknown as IUserTourneyStatus)

  const { userTournamentStatus = -1, isAicDiscountApplicable = false } = userTournamentStatusData

  const {
    isPromoBalanceAllowed = false,
    isTourneyOnBreak = false,
    registerCoinTypes = [],
    totalBuyin = 0,
    isBubbleProtectionAllowed = false,
    tournamentTypeId
  } = dynamicLobbyData

  const discountData: ITourneySubscriptionData = tourneyDetails?.discountData
    ? (tourneyDetails.discountData as ITourneySubscriptionData)
    : ({} as unknown as ITourneySubscriptionData)
  const { subscribedMemberBuyin, isSubscriptionEnabled } = discountData

  const { isFinalDay = false, tournamentStatus = -1 } = dynamicLobbyData

  const [fetching, setFetching] = useState<boolean>(true)

  const shouldShowTicketAvailability =
    !!tourneyTickets?.length && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(userTournamentStatus)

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

  const isAICEnabledForTourney = store.AppStaticConfigStore?.aicConfig?.tourney?.enabled
  const isAICMember = store.AICStore?.aicMemberData?.aicActiveMember
  const isDiscounted = isAICEnabledForTourney && isAICMember && isSubscriptionEnabled && isAicDiscountApplicable
  const finalBuyin = isDiscounted ? subscribedMemberBuyin : totalBuyin
  const isPSLTourney = tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const isEligibleForPSL = store.PSLStore.userEligible
  const isPSLTicketsClaimed = store.PSLStore?.userTickets?.isClaimed

  const onBubbleViewMore = useRef((): void => {
    store.ToasterStore?.removeBottomSheetDialog(BUBBLE_PROTECTION_ID)
    navigation.navigate('MSite', {
      screen: 'Bubble Protection',
      mSiteFileName: MSITE_PAGES.BUBBLE_PROTECTION
    })
  }).current

  const showBubbleProtectionModal = useRef((): void => {
    onPressInfo(BubbleProtectionModal, false, 'Bubble Protection', BUBBLE_PROTECTION_ID, [{ title: 'View Details', onPress: onBubbleViewMore }])
  }).current

  const showBubbleRefundModal = useRef((): void => {
    onPressInfo(BubbleRefundModal, false, 'Bubble Protection Refund', BUBBLE_PROTECTION_ID, [{ title: 'View Details', onPress: onBubbleViewMore }])
  }).current

  const sendFirebaseEvent = (eventName: string): void => {
    trackCustomEventFirebase(eventName, store.AuthStore.userTypeInfo, {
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

  const openTableWithUserId = useCallback(async (userId: number = 0): Promise<void> => {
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

  const onClaimPSLTicket = useRef(async () => {
    await store.PSLStore.getPSLData()
    store.ToasterStore.removeBottomSheetDialog('PSLClaimTicketModal')
    sendFirebaseEvent(TRACK_EVENTS.TOUR_REGISTER_CLICK)
  }).current

  const showPSLClaimSheet = useRef((): void => {
    store.ToasterStore.showBottomSheetDialog({
      id: 'PSLClaimTicketModal',
      children: <PSLClaimModal onSuccess={onClaimPSLTicket} />,
      handleComponent: null,
      backgroundStyle: { backgroundColor: 'transparent' },
      snapPoints: [580]
    })
  }).current

  const checkPSLRegistrationValidation = useCallback((): boolean => {
    // check for PSL eligibility and ticketClaim for PSL Tournaments
    if (isPSLTourney ) {
      if (!isEligibleForPSL) {
        RootNavigation.navigate('PSL', {
          screen: PSLHomeTabName.Overview
        })
        return false
      }
      if (!isPSLTicketsClaimed) {
        showPSLClaimSheet()
        return false
      }
    }
    return true
  }, [isPSLTourney, isEligibleForPSL, isPSLTicketsClaimed, showPSLClaimSheet])

  const onButtonPress = useCallback(() => {
    if (userTourneyStatusError) {
      getTourneyDetails([TOURNEY_REQUESTS.USER_TOURNEY_STATUS])
      return
    }
    if (!userTournamentStatus) {
      return
    }
    switch (userTournamentStatus) {
      case TOURNEY_DETAILS_STATUS.REGISTER:
      case TOURNEY_DETAILS_STATUS.LATE_REG: {
        const allowRegistration = checkPSLRegistrationValidation()
        if (!allowRegistration) return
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
        openTableWithUserId()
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
  }, [userTournamentStatus, tourneyDetails, userTourneyStatusError, checkPSLRegistrationValidation])

  const getTourneyDetails = useCallback(
    async (
      requests: TOURNEY_REQUESTS[] = [TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA],
      forceFetch: boolean = false
    ) => {
      const startTimeStamp = Date.now()
      Logger.log('REQUESTS ====>', startTimeStamp, { requests })
      if (requests?.length) {
        const promiseRequests: TTourneyRequestsReturnType = []
        requests.forEach((request: TOURNEY_REQUESTS) => {
          if (request === TOURNEY_REQUESTS.USER_TOURNEY_STATUS) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getUserTourneyStatus().then(resolve)))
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
          } else if (request === TOURNEY_REQUESTS.TOURNAMENT_SUBSCRIPTION_DATA) {
            promiseRequests.push(new Promise((resolve) => tourneyDetails?.getTourneySubscriptionData().then(resolve)))
          }
        })
        await Promise.all(promiseRequests)
        if (requests.includes(TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA)){
          setFetching(false)
        }
      }
      Logger.log('REQUESTS ====>', Date.now(), { timeTaken: Date.now() - startTimeStamp })
    }, [tourneyDetails]
  )

  const onTabPress = useRef((tabName: TourneyDetailsTabName) => {
    Logger.info(`HomeTourneyDetailsV3::onTabPress - tabName - ${tabName}`)
    getTourneyDetails([TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA])
  }).current

  const onGraphQLQueryError = useRef(() => {
    Logger.error('HomeTourneyDetailsV3::onGraphQLQueryError', new Error('Error in fetching tourney listing from tourney details'))
  }).current

  const { fetchParentSattyData } = useParentSattyListGraphQL(tourney.tourneyId, tourneyDetails, onGraphQLQueryError)

  useFocusEffect(
    useCallback(() => {
      if (tourneyDetails?.serverUrl) {
        getTourneyDetails()
        getTourneyDetails([TOURNEY_REQUESTS.USER_TOURNEY_STATUS, TOURNEY_REQUESTS.TOURNAMENT_SUBSCRIPTION_DATA])
        tourneyDetails?.getTourneyTickets?.()
        fetchParentSattyData()
      }
      return (): void => {
        unsubscribeBalance.current?.()
      }
    }, [tourneyDetails])
  )

  useEffect(() => {
    if (tournament?.serverUrl) {
      RootNavigation.setParams({tourney: {...tourney, ...tournament }} as never)
    }
  }, [tournament])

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

  const setTabsInOrder = useCallback((status: TOURNEY_LIST_STATUS, satelliteCount: number, finalDay: boolean) => {
    const newTabs = getTourneyTabsInOrder(status, satelliteCount || 0, finalDay)
    setTabs([...newTabs])

    if (
      ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.FINISHED].includes(status)) &&
      initialTab !== TourneyDetailsTabs[1].name
    ) {
      setInitialTab(TourneyDetailsTabs[1].name)
    } else {
      setInitialTab(props.route.params?.initialTabName || TourneyDetailsTabName.DetailsTab)
    }
  }, [initialTab, props.route.params?.initialTabName])

  useEffect(() => {
    if (tournamentStatus > -1) {
      setTabsInOrder(tournamentStatus, tourneyDetails?.satelliteList?.length || 0, isFinalDay)
    }
  }, [tournamentStatus, tourneyDetails?.satelliteList?.length, isFinalDay])

  const onRetryPress = useRef(async () => {
    setFetching(true)
    await fetchMetaData()
    await getTourneyDetails(
      [TOURNEY_REQUESTS.USER_TOURNEY_STATUS, TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA, TOURNEY_REQUESTS.TOURNAMENT_SUBSCRIPTION_DATA],
      true
    )
    setFetching(false)
  }).current

  const returnToLobby = useRef(() => {
    navigation.dispatch(StackActions.replace('HomeTourney'))
  }).current

  return (
    <>
      <TourneyRegistrationModal ref={tourneyDetailsModalRef} tourneyDetails={tourneyDetails} />
      <View style={styles.Container}>
        <ScreenHeader
          onBackButtonPress={onBackButtonPress}
          containerStyle={styles.HeaderContainer}
          leftComponent={<HeaderLeftComponent onBackButtonPress={onBackButtonPress} />}
        />
        {metaError ? (
          <GenericErrorLottie
            title={cTranslate('tourney.tourneyMetaNA')}
            lottieSource={images.image_no_results}
            actionText={cTranslate('tourney.tourneyMetaNaCta')}
            containerStyle={styles.ErrorStyle}
            onPress={returnToLobby}
            isLottie={false}
            isImage={true}
          />
        ) : fetching || fetchingMeta ? (
          <Loader />
        ) : isSuccess && initialTab ? (
          <>
            <HomeTourneyDetailsTopNavigatorV3
              tourneyDetails={tourneyDetails}
              openTableWithRoomId={openTableWithRoomId}
              openTableWithUserId={openTableWithUserId}
              onTabPress={onTabPress}
              tabs={tabs}
              initialTab={initialTab}
              getTourneyDetails={getTourneyDetails}
              headerLeftComponent={<HeaderLeftComponent onBackButtonPress={onBackButtonPress} />}
              showBubbleProtectionModal={showBubbleProtectionModal}
              showBubbleRefundModal={showBubbleRefundModal}
              {...props}
            />
            <PokerBreakContainer />
            <Footer
              tournamentStatus={tournamentStatus}
              showBubbleProtectionModal={showBubbleProtectionModal}
              isBubbleProtectionAllowed={isBubbleProtectionAllowed}
              shouldShowTicketAvailability={shouldShowTicketAvailability}
              buttonDetails={buttonDetails}
              onButtonPress={onButtonPress}
              buttonDisabled={buttonDisabled}
              canUserRegister={canUserRegister}
              isUserError={store?.AppStateStore?.isPokerBreakEnabled || store?.AppStateStore?.isAccountBlocked}
              isBonusChipsAllowed={isPromoBalanceAllowed}
              isBreak={isTourneyOnBreak}
              buyIn={finalBuyin}
              isTicketOnly={registerCoinTypes?.length === 1 && registerCoinTypes[0] === COIN_TYPE.TICKET}
              isLoading={userTourneyStatusLoading}
              hasStatusError={userTourneyStatusError}
            />
          </>
        ) : (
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
