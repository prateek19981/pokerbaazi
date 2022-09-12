import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AppHaptics, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { FREEROLL_PRACTICE_TABS, HAND_HISTORY_TABS, LEADERBOARD_TABS } from '@constants'

import { AnimationType, CustomPressable, CustomText } from '../custom-native-components'

import { makeStyles } from './active-table-badge.style'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateSpring } from '../../screens/poker-tables/poker-table-view-new/blocks'

interface ActiveTableBadgeProps {}

const BottomTabScreens = [
  'Home', 'Refer & Earn', 'Transactions', 'Friends Invited', 'Winners', 'Cashier', 'More', 'Referral', // Lobby Screens
  'PokerSchoolPracticeGames', 'PokerSchoolHome', 'PokerSchoolCourses', 'PokerSchoolLearning', 'PokerSchoolFeeds', // School Lobby Screens
  'LeaderboardInfo', 'LeaderboardUserStats', 'PersonalisedTargetSummary'
]

if (Device.isSchool) {
  BottomTabScreens.push(FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name)
}

const NormalScreens = [
  'HomeCashGames', 'HomeCashGamesItemModal', // Cash Games
  'HomeTourney', 'TAB1', 'TAB2', 'TAB3', 'TAB4', 'HomeTourneyRegistered', // Tournament Screens
  'HomeSitAndGo', // Sit and Go
  FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name, // Freeroll Practice Screens
  'HomePrivateGames',
  'PokerSchoolFreeLessons', 'PokerSchoolIndividualCourse', 'PokerSchoolVideoPlayer', 'PokerSchoolFreeQuizzes', // School Screens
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
]

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const turnIndicatorOpacity = useSharedValue(0)
  const translateY = useSharedValue(0)

  const isVibrationSelected = store.PokerTables.isVibrationSelected
  const currentRouteName = store.NavigationState.currentRouteName
  const openTables = store.PokerTables.openTables.filter(table => !table.isTableExiting)

  const activeTablesCount = openTables.length
  const isUserTurn = openTables.filter(table => table.userTabTimer).length > 0
  const isTableFocused = currentRouteName?.startsWith('table-')
  const { isZoomBuyInOpen, isAofBuyInOpen } = store.PokerTables

  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isAllowedScreen = isBottomTab || NormalScreens.includes(currentRouteName)
  const isFiltersVisible = store.HomeCashGamesGroupsStore.isFilterModalVisible || store.HomeTourneysListStore.isFilterModalVisible || store.PersonalisedTargetStore.isFilterModalVisible
  const isVisible = !isFiltersVisible && isAllowedScreen && activeTablesCount && !isTableFocused && !isZoomBuyInOpen && !isAofBuyInOpen

  const openGameTables = useRef(() => {
    navigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true })
    trackCustomEventFirebase(TRACK_EVENTS.ACTIVE_TABLE_BADGE_CLICKED, store.AuthStore)
    navigation.dispatch(StackActions.popToTop())
  }).current

  const turnIndicatorStyle = useAnimatedStyle(() => {
    return {
      opacity: turnIndicatorOpacity.value,
      transform: [{ scale: turnIndicatorOpacity.value }]
    }
  })

  const containerStyle = useAnimatedStyle(() => {
    return { transform: [{ translateY: translateY.value }] }
  })

  useEffect(() => {
    animateSpring(turnIndicatorOpacity, isUserTurn ? 1 : 0)
  }, [isUserTurn])

  useEffect(() => {
    if (currentRouteName !== 'PokerTableMain') {
      animateSpring(translateY, isBottomTab ? -45 : 0)
    }
  }, [isBottomTab, isAllowedScreen])

  useEffect(() => {
    if (isUserTurn && isVibrationSelected) {
      AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
    }
  }, [isUserTurn])

  return useMemo(() => {
    return isVisible ? (
      <CustomPressable animated={true} animationType={AnimationType.OPACITY} style={[styles.OpenTable, containerStyle]} onPress={openGameTables} >
        <CustomText style={styles.OpenTableText}>{activeTablesCount} Active Table{activeTablesCount > 1 && 's'}</CustomText>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={styles.MR11}/>
        <Animated.View style={[styles.UserTurnNotification, turnIndicatorStyle]}>
          <CustomText style={styles.Exclamation}>!</CustomText>
        </Animated.View>
      </CustomPressable>
    ) : null
  }, [isVisible, activeTablesCount])
})
