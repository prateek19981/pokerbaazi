import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AppHaptics, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import {
  CASH_LOBBY_LISTING_SCREENS,
  FREEROLL_PRACTICE_TABS,
  HAND_HISTORY_TABS,
  LEADERBOARD_TABS,
  POKER_SCHOOL_SCREENS,
  PRACTICE_LOBBY_LISTING_SCREENS,
  TOURNEY_LISTING_SCREENS,
} from '@constants'

import { AnimationType, CustomPressable, CustomText } from '../custom-native-components'
import { Icon } from '../icon'

import { makeStyles } from './active-table-badge.style'
import { Animated, View } from 'react-native'
import { getGameNameFromGameState } from '@screens'

interface ActiveTableBadgeProps {
  onShuffleModal?: boolean
  handReplayer?: boolean
  style?: any
}

const BottomTabScreens = [
  'Home', 'Refer & Earn', 'Transactions', 'Friends Invited', 'Winners', 'Cashier', 'More', 'Referral', // Lobby Screens
  'PokerSchoolPracticeGames', 'PokerSchoolHome', 'PokerSchoolCourses', 'PokerSchoolLearning', 'PokerSchoolFeeds', // School Lobby Screens
  'LeaderboardInfo', 'LeaderboardUserStats', 'PersonalisedTargetSummary'
]

if (Device.isSchool) {
  BottomTabScreens.push(FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name)
}

const NormalScreens = [
  ...CASH_LOBBY_LISTING_SCREENS,
  ...TOURNEY_LISTING_SCREENS,
  ...PRACTICE_LOBBY_LISTING_SCREENS,
  ...POKER_SCHOOL_SCREENS,
  'CashierOffers', // Deposit Offers
  'DrawerMyCareer', // My Career
  'Deposits', 'Withdrawals', 'Fantasy Cricket', 'Commission', 'TDS', 'Bonus', 'Rewards', 'Tournament Figures', // My Transactions
  'CURRENT TICKETS', 'PAST TICKETS', // My Tickets
  LEADERBOARD_TABS.cashGames.name, LEADERBOARD_TABS.tournaments.name, // Leaderboard
  HAND_HISTORY_TABS.cashGames.name, HAND_HISTORY_TABS.tournaments.name, // Hand History
  'DrawerMyInfo',
  'CashLeaderboardListing',
  'PersonalisedTargetCoinsLedger', 'PersonalisedTargetsRecentClaims', 'PersonalisedTargetsAllTickets',
  'PersonalisedTargetExpiredTargetsList', 'PersonalisedTargetDetails',
  'PokerTableReplayer', // poker table replayer,
  'Missions',
  'BadBeatCounter',
  'MyBadBeatList',
]

const showProps = { display: 'flex', style: { position: 'absolute' } }
const hideProps = { display: 'none', style: { position: 'relative' } }

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(({ onShuffleModal = false, handReplayer = false, style }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const turnIndicatorRef = useRef(null)
  const translateY = useRef(new Animated.Value(0)).current
  const translateX = useRef(new Animated.Value(0)).current
  const isBadgeOpen = useRef(false) // used for hand player

  const { isShuffleModalVisible, setShuffleModalVisible } = store.PokerShuffledStore
  const isVibrationSelected = store.PokerTables.isVibrationSelected
  const currentRouteName = store.NavigationState.currentRouteName
  const openTables = store.PokerTables?.openTables?.filter((table) => !table.isTableExiting)

  const activeTablesCount = openTables.length
  const isUserTurn = openTables.filter((table) => table.userTabTimer).length > 0

  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isAllowedScreen = isBottomTab || NormalScreens.includes(currentRouteName)
  const isFiltersVisible =
    store.HomeCashGamesGroupsStore.isFilterModalVisible ||
    store.HomeTourneysListStore.isFilterModalVisible ||
    store.PersonalisedTargetStore.isFilterModalVisible
  const showOnShuffleModal = !isShuffleModalVisible || onShuffleModal
  const isVisible =
  showOnShuffleModal && !isFiltersVisible && isAllowedScreen && activeTablesCount && !store.isTableFocused

  const openGameTables = useRef(() => {
    if (handReplayer && !isBadgeOpen.current) {
      openBadge()
      autoCloseBadge()
      return
    }

    const table = store.PokerTables.activeTable
    const gameState = table.c.gameState
    const miniGamesTypeId = gameState.gameId

    navigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true, hideHandHistoryModal: handReplayer })
    trackCustomEventFirebase(TRACK_EVENTS.ACTIVE_TABLE_BADGE_CLICKED, store.AuthStore, {
      big_blind: gameState?.gameBigBlind,
      list_type: getGameNameFromGameState(gameState),
      game_type: miniGamesTypeId,
      table_id: table.id,
      hand_id: gameState.gameHandId,
    },)
    if (store.NavigationState.currentRouteName !== 'Home') {
      navigation.dispatch(StackActions.popToTop())
    }
    setShuffleModalVisible(false)
  }).current

  const openBadge = useRef(() => {
    isBadgeOpen.current = true
    Animated.timing(translateX, {
      toValue: -15 - (style?.left ?? 0),
      duration: 250,
      useNativeDriver: true,
    }).start()
  }).current

  const autoCloseBadge = useRef((time = 2000) => {
    setTimeout(() => {
      isBadgeOpen.current = false
      Animated.timing(translateX, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start()
    }, time)
  }).current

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
    turnIndicatorRef.current?.setNativeProps(isUserTurn ? showProps : hideProps)
    if (handReplayer && isVisible) {
      openBadge()
    }
  }, [isUserTurn])

  useEffect(() => {
    if (currentRouteName !== 'PokerTableMain') {
      Animated.timing(translateY, {
        toValue: isBottomTab || isShuffleModalVisible ? -45 : 0,
        duration: 250,
        useNativeDriver: true,
      }).start()
    }
  }, [isBottomTab, isAllowedScreen, isShuffleModalVisible])

  useEffect(() => {
    if (isUserTurn && isVibrationSelected) {
      AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
    }
  }, [isUserTurn])
  return useMemo(() => {
    return isVisible ? (
      <CustomPressable
        useRn={true}
        animationType={AnimationType.OPACITY}
        style={[isShuffleModalVisible ? styles.OpenTableForShuffledActive : styles.OpenTable, style, containerStyle]}
        onPress={openGameTables}
      >
        <CustomText style={styles.OpenTableText}>
          {activeTablesCount} Active Table{activeTablesCount > 1 && 's'}
        </CustomText>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={styles.MR11} />
        <View ref={turnIndicatorRef} style={styles.UserTurnNotification}>
          <CustomText style={styles.Exclamation}>!</CustomText>
        </View>
      </CustomPressable>
    ) : null
  }, [isVisible, activeTablesCount, showOnShuffleModal])
})
