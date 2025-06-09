import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { colors } from '@theme'
import { useStores } from '@models'
import { AppHaptics, GameLobbyUtils, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import {
  BottomTabScreens,
  CASH_LOBBY_LISTING_SCREENS,
  HAND_HISTORY_TABS,
  LEADERBOARD_TABS,
  MISSIONS_TABS,
  OFC_LISTING_SCREENS,
  PaymentStatus,
  POKER_SCHOOL_SCREENS,
  POKER_TV_TABS,
  PokerShotsScreens,
  PRACTICE_LOBBY_LISTING_SCREENS,
  TOURNEY_LISTING_SCREENS
} from '@constants'

import { AnimationType, CustomPressable, CustomText } from '../custom-native-components'
import { Icon } from '../icon'

import { Animated, View } from 'react-native'
import { PokerGameUtils } from '../../screens/poker-tables/poker-table-main/utils'
import { styles } from './active-table-badge.style'
import { PT_DETAILS_TAB_TYPES } from '../../navigation/pt-details-navigator'
import { PT_HOME_TAB_TYPES } from '../../navigation/pt-home-navigator'

interface ActiveTableBadgeProps {
  handReplayer?: boolean
  style?: any
}

const NormalScreens = [
  ...CASH_LOBBY_LISTING_SCREENS,
  ...OFC_LISTING_SCREENS,
  ...TOURNEY_LISTING_SCREENS,
  ...PRACTICE_LOBBY_LISTING_SCREENS,
  ...POKER_SCHOOL_SCREENS,
  'CashierOffers', // Deposit Offers
  'DrawerMyCareer', // My Career
  'CashierTransactions', // My Transactions
  'CURRENT TICKETS',
  'PAST TICKETS', // My Tickets
  LEADERBOARD_TABS.cashGames.name,
  LEADERBOARD_TABS.tournaments.name, // Leaderboard
  HAND_HISTORY_TABS.cashGames.name,
  HAND_HISTORY_TABS.tournaments.name,
  HAND_HISTORY_TABS.ofp.name, // Hand History
  'DrawerMyInfo',
  'CashLeaderboardListing',
  'PersonalisedTargetCoinsLedger',
  'PersonalisedTargetsRecentClaims',
  'PersonalisedTargetsAllTickets',
  'PersonalisedTargetExpiredTargetsList',
  'PersonalisedTargetDetails',
  'PokerTableReplayer', // poker table replayer,
  'Missions',
  'BadBeatCounter',
  'MyBadBeatList',
  'PokerTvHome',
  'PokerTvVideoDetails',
  'PokerTvSeriesDetails',
  'PokerTvCategories',
  'PokerTvSeriesGroup',
  'PokerTvVideosList',
  'PokerTvShortsList',
  'PokerTvShorts',
  'PokerTvDiscover',
  'PokerTvDiscoverResults',
  'PokerTvPlayersScreen',
  'VideosSeries',
  'ShortsSeries',
  POKER_TV_TABS.pokerTv.name,
  POKER_TV_TABS.learn.name, // Poker TV
  'PoyLeaderboard',
  'PoyLeaderboardInfo',
  'Leaderboards',
  'LeaderboardGameDashboard',
  'LeaderboardList',
  'MyLeaderboards',
  'HomeFreerollGames',
  'HomeOpenFace',
  'AllOfcPromotions',
  'OfcPromotionScreen',
  'OfcAllCashRewards',
  'OfcRewardsCoinBalance',
  'OFC_STAKE_0',
  'OFC_STAKE_1',
  'OFC_STAKE_2',
  'OFC_STAKE_3',
  'OFC_STAKE_4',
  'OFC_STAKE_5',
  'OFC_STAKE_6',
  'OFC_STAKE_7',
  'OFC_STAKE_8',
  'OFC_STAKE_9',
  'OFC_STAKE_10',
  MISSIONS_TABS.active.name,
  MISSIONS_TABS.rewards.name,
  MISSIONS_TABS.faq.name, // Missions Tabs
  'DrawerHandHistorySession',
  'SUMMARY',
  'DETAILS',
  'RaiseABug',
  // Personalised Target
  'PersonalisedTargetV2',
  'PersonalisedTargetDetailsV2',
  PT_DETAILS_TAB_TYPES.ALL_REWARDS,
  PT_DETAILS_TAB_TYPES.CLAIMED_REWARDS,
  PT_HOME_TAB_TYPES.ACTIVE,
  PT_HOME_TAB_TYPES.COMPLETED,
  'PersonalisedTargetsCoinsHistory',
  'PersonalisedTargetsHandsPlayed',
  'PersonalisedTargetsAllRewards',
  'NPSDailyWinners',
  'NPSSearchDailyWinners',
  'NPSWinnersFinalTable',
  'TrophyAndCabinet',
  'TrophyEvents',
  'LobbyMSite',
  'AICScreen',
  'AICDashboard',
  'AICDiscountedTickets',
  'AICActionHistory',
  'AICBenefitsScreen',
  'AICMain',
  'MoneyMaker',
  'MoneyMakerWinnersFinalTable',
  'ResponsibleGaming',
  'DepositLimits',
  'PokerBreak',
  'RgGameLimits',
  'Cash Game Limit',
  'OFP Game Limit',
  'BaaziCare',
  'MoneyMakerWinnersGallery',
  'Active Tickets',
  'Past Tickets',
  'Ticket',
  'History'
]

const MinimisedScreens = [
  'PoyLeaderboard',
  'PoyLeaderboardInfo',
  'PokerShots',
  'PokerTvHome',
  POKER_TV_TABS.learn.name,
  POKER_TV_TABS.pokerTv.name,
  'PokerTvCategories',
  'PokerTvSeriesGroup',
  'PokerTvVideosList',
  'PokerTvShortsList',
  'VideosSeries',
  'ShortsSeries',
  'PokerTvVideoDetails',
  'PokerTvShorts',
  'PokerTvDiscover',
  'PokerTvDiscoverResults',
  'PokerTvPlayersScreen',
  'OFC_STAKE_0',
  'OFC_STAKE_1',
  'OFC_STAKE_2',
  'OFC_STAKE_3',
  'OFC_STAKE_4',
  'OFC_STAKE_5',
  'OFC_STAKE_6',
  'OFC_STAKE_7',
  'OFC_STAKE_8',
  'OFC_STAKE_9',
  'OFC_STAKE_10',
  'AllOfcPromotions',
  'OfcPromotionScreen',
  'OfcAllCashRewards',
  'OfcRewardsCoinBalance',
  'DrawerHandHistorySession',
  'SUMMARY',
  'DETAILS',
  'RaiseABug',
  // Personalised Target
  'PersonalisedTargetV2',
  'PersonalisedTargetDetailsV2',
  PT_DETAILS_TAB_TYPES.ALL_REWARDS,
  PT_DETAILS_TAB_TYPES.CLAIMED_REWARDS,
  PT_HOME_TAB_TYPES.ACTIVE,
  PT_HOME_TAB_TYPES.COMPLETED,
  'PersonalisedTargetsCoinsHistory',
  'PersonalisedTargetsHandsPlayed',
  'PersonalisedTargetsAllRewards',
  'NPS',
  'NPSDailyWinners',
  'NPSSearchDailyWinners',
  'NPSWinnersFinalTable',
  'TrophyAndCabinet',
  'TrophyEvents',
  'LobbyMSite',
  ...PokerShotsScreens,
  'AICScreen',
  'AICDashboard',
  'AICDiscountedTickets',
  'AICActionHistory',
  'AICBenefitsScreen',
  'AICMain',
  'ResponsibleGaming',
  'DepositLimits',
  'PokerBreak',
  'RgGameLimits',
  'Cash Game Limit',
  'OFP Game Limit',
  'BaaziCare'
]

const ScreensWithCustomBottomSpace = {
  RaiseABug: -90
}

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(({ handReplayer = false, style }) => {
  const store = useStores()
  const timeoutRef = useRef(null)

  const { homeScreenFocused } = store.AppStateStore
  const { updateNudgeVisible } = store.AppUpdateStore
  const { depositTransactionData, withdrawTransactionData, closedTransactionIds, withdrawTransactionIds, depositTransactionIds } =
    store.CashierStore

  const emailVerified = store?.UserStore?.personalInformation?.emailVerified || 0
  const { isUploading = false, isGoBackModalVisible = false, isDescriptionFilled = false } = store?.RaiseABugStore || {}

  const isPendingNudge = useMemo(() => {
    if (Object.keys(withdrawTransactionData).length > 0 || Object.keys(depositTransactionData).length > 0) {
      const allTransactionIds = [...depositTransactionIds, ...withdrawTransactionIds]
      const transactions = [...Object.values(depositTransactionData), ...Object.values(withdrawTransactionData)]
      return !!Object.values(transactions as any[]).filter(
        (transactionId) =>
          !closedTransactionIds.includes(transactionId.txnid) &&
          allTransactionIds.includes(transactionId.txnid) &&
          [PaymentStatus.IN_PROCESS, PaymentStatus.PENDING].includes(transactionId?.paymentStatus?.toLowerCase())
      ).length
    }
    return false
  }, [
    depositTransactionData,
    withdrawTransactionData,
    closedTransactionIds.length,
    depositTransactionIds.length,
    withdrawTransactionIds.length
  ])

  const isVibrationSelected = store.PokerTables.isVibrationSelected
  const currentRouteName = store.NavigationState.currentRouteName
  const openTables = store.PokerTables?.openTables?.filter((table) => !table.isTableExiting)

  const { activeMissions, isMissionEnabledForUser, isMissionNudgeActive } = store.MissionsStore
  const missions = activeMissions?.missions || []
  const isMinimizedMode =
    MinimisedScreens.includes(currentRouteName) ||
    (homeScreenFocused && (isPendingNudge || (missions.length && isMissionEnabledForUser) || isMissionNudgeActive || updateNudgeVisible))

  const translateY = useRef(new Animated.Value(0)).current
  const translateX = useRef(new Animated.Value(0)).current
  const isBadgeOpen = useRef(false) // used for hand player

  const activeTablesCount = openTables.length
  const isUserTurn = openTables.filter((table) => table.userTabTimer).length > 0
  const hasCustomBottomSpace = Object.keys(ScreensWithCustomBottomSpace).includes(currentRouteName)
  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isAllowedScreen = isBottomTab || NormalScreens.includes(currentRouteName)
  const isFiltersVisible =
    store.HomeCashGamesGroupsStore.isFilterModalVisible ||
    store.HomeTourneysListStore.isFilterModalVisible ||
    store.PersonalisedTargetStore.isFilterModalVisible ||
    store.WalletTransactionStore.isModalVisible
  const isVisible = !isFiltersVisible && isAllowedScreen && activeTablesCount && !store.isTableFocused
  const isNavigationStoppedForReportIssue = currentRouteName === 'RaiseABug' && isDescriptionFilled && !isGoBackModalVisible

  const openGameTables = useCallback(() => {
    if ((handReplayer || isMinimizedMode) && !isBadgeOpen.current) {
      openBadge()
      autoCloseBadge()
      return
    }
    if (isNavigationStoppedForReportIssue) {
      store?.RaiseABugStore?.updateIsGoBackModalVisible(true)
      return
    }

    const gameState = store.PokerTables.activeTable?.c?.gameState
    trackCustomEventFirebase(TRACK_EVENTS.ACTIVE_TABLE_BADGE_CLICKED, store.AuthStore, {
      big_blind: gameState?.gameBigBlind,
      list_type: PokerGameUtils.getGameNameFromGameState(gameState),
      game_type: gameState?.gameId,
      table_id: store.PokerTables.activeTable?.id,
      hand_id: gameState?.gameHandId
    })

    GameLobbyUtils.navigateToTableNavigator([], false, handReplayer)
  }, [handReplayer, isMinimizedMode, isNavigationStoppedForReportIssue])

  const openBadge = useCallback(() => {
    isBadgeOpen.current = true
    Animated.timing(translateX, {
      toValue: -15 - (isMinimizedMode ? -110 : (style?.left ?? 0)),
      duration: 250,
      useNativeDriver: true
    }).start()
  }, [isMinimizedMode])

  const autoCloseBadge = useRef((time = 2000) => {
    timeoutRef.current = setTimeout(() => {
      isBadgeOpen.current = false
      Animated.timing(translateX, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true
      }).start()
    }, time)
  }).current

  const getBottomSpacing = useCallback(() => {
    if ((!emailVerified && currentRouteName === 'RaiseABug') || isUploading || isGoBackModalVisible) {
      return 100 // out of viewport
    }
    return isBottomTab ? -68 : hasCustomBottomSpace ? ScreensWithCustomBottomSpace[currentRouteName] : 0
  }, [emailVerified, currentRouteName, isBottomTab, hasCustomBottomSpace, isUploading, isGoBackModalVisible])

  const containerStyle = { transform: [{ translateY }, { translateX }] }

  useEffect(() => {
    if (handReplayer && isVisible) {
      if (!isBadgeOpen.current) {
        openBadge()
      }
      if (!isUserTurn) {
        autoCloseBadge()
      }
    }
  }, [])

  useEffect(() => {
    if (isUserTurn && (handReplayer || isMinimizedMode) && isVisible) {
      openBadge()
    }
  }, [isUserTurn, isMinimizedMode, handReplayer])

  useEffect(() => {
    if (!handReplayer) {
      if (isMinimizedMode) {
        if (!isBadgeOpen.current) {
          openBadge()
        }
        if (!isUserTurn) {
          autoCloseBadge()
        }
      } else {
        clearTimeout(timeoutRef.current)
        autoCloseBadge(0)
      }
    }
  }, [isUserTurn, isMinimizedMode, handReplayer])

  useEffect(() => {
    const toValue = getBottomSpacing()
    if (currentRouteName !== 'PokerTableMain') {
      Animated.timing(translateY, {
        toValue,
        duration: 250,
        useNativeDriver: true
      }).start()
    }
  }, [isBottomTab, isAllowedScreen, store.isAppMinimized, hasCustomBottomSpace, emailVerified, isUploading, isGoBackModalVisible])

  useEffect(() => {
    if (isUserTurn && isVibrationSelected) {
      AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
    }
  }, [isUserTurn])
  return useMemo(
    () =>
      isVisible
        ? (
          <CustomPressable
            useRn={true}
            animationType={AnimationType.OPACITY}
            style={[styles.OpenTable, isMinimizedMode && styles.MinimizedModeStyle, style, containerStyle]}
            onPress={openGameTables}
          >
            <CustomText style={[styles.OpenTableText, activeTablesCount > 1 && styles.OpenTableSamllText]}>
              {activeTablesCount} Active Table{activeTablesCount > 1 && 's'}
            </CustomText>
            <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={styles.MR11} />
            {isUserTurn
              ? (
                <View style={styles.UserTurnNotification}>
                  <CustomText style={styles.Exclamation}>!</CustomText>
                </View>
              )
              : null}
          </CustomPressable>
        )
        : null,
    [isVisible, activeTablesCount, isUserTurn, isMinimizedMode, isNavigationStoppedForReportIssue]
  )
})
