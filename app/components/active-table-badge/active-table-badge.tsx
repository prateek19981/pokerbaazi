import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Device, AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { FREEROLL_PRACTICE_TABS } from '@constants'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { makeStyles } from './active-table-badge.style'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(CustomTouchableOpacity)

interface ActiveTableBadgeProps {}

const BottomTabScreens = [
  'Home', 'Refer & Earn', 'Transactions', 'Friends Invited', 'Winners', 'Cashier', 'More', 'Referral', // Lobby Screens
  'PokerSchoolPracticeGames', 'PokerSchoolHome', 'PokerSchoolCourses', 'PokerSchoolLearning', 'PokerSchoolFeeds' // School Lobby Screens
]

if (Device.isSchool) {
  BottomTabScreens.push(FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name)
}

const NormalScreens = [
  'HomeCashGames', 'HomeCashGamesItemModal', // Cash Games
  'HomeAllInOrFold', 'HomeAofGamesItemModal', // AoF Screens
  'HomeTourney', 'TAB1', 'TAB2', 'TAB3', 'TAB4', 'HomeTourneyRegistered', // Tournament Screens
  'HomeSitAndGo', // Sit and Go
  FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name, // Freeroll Practice Screens
  'HomePrivateGames',
  'PokerSchoolFreeLessons', 'PokerSchoolIndividualCourse', 'PokerSchoolVideoPlayer', 'PokerSchoolFreeQuizzes' // School Screens
]

const TimingTranslateConfig = { duration: 500 }
const TimingIndicatorConfig = { duration: 200 }

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const turnIndicatorOpacity = useSharedValue(0)
  const animatedTurnIndicatorOpacity = useAnimatedStyle(() => {
    return {
      transform: [{ scale: turnIndicatorOpacity.value }],
      opacity: turnIndicatorOpacity.value
    }
  }, [])
  const translateY = useSharedValue(0)
  const animatedTranslateStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    }
  }, [])

  const isVibrationSelected = store.PokerTables.isVibrationSelected
  const currentRouteName = store.NavigationState.currentRouteName
  const openTables = store.PokerTables.openTables

  const activeTablesCount = openTables.length
  const isUserTurn = openTables.filter(table => table.userTabTimer).length > 0
  const isTableFocused = currentRouteName?.startsWith('table-')
  const { isZoomBuyInOpen } = store.PokerTables

  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isAllowedScreen = isBottomTab || NormalScreens.includes(currentRouteName)
  const isVisible = isAllowedScreen && activeTablesCount && !isTableFocused && !isZoomBuyInOpen

  const openGameTables = useCallback(() => {
    navigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true })
    trackCustomEventFirebase(TRACK_EVENTS.ACTIVE_TABLE_BADGE_CLICKED, store.AuthStore)
  }, [])

  useEffect(() => {
    turnIndicatorOpacity.value = withTiming(isUserTurn ? 1 : 0, TimingIndicatorConfig)
  }, [isUserTurn])

  useEffect(() => {
    if (currentRouteName !== 'PokerTableMain') {
      translateY.value = withTiming(isBottomTab ? -45 : 0, TimingTranslateConfig)
    }
  }, [isBottomTab, isAllowedScreen])

  useEffect(() => {
    if (isUserTurn && isVibrationSelected) {
      AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
    }
  }, [isUserTurn])

  return useMemo(() => {
    return isVisible ? (
      <AnimatedTouchableOpacity style={[styles.OpenTable, animatedTranslateStyle]} onPress={openGameTables} >
        <CustomText style={styles.OpenTableText}>{activeTablesCount} Active Table{activeTablesCount > 1 && 's'}</CustomText>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={styles.MR11}/>
        <Animated.View style={[styles.UserTurnNotification, animatedTurnIndicatorOpacity]}>
          <CustomText style={styles.Exclamation}>!</CustomText>
        </Animated.View>
      </AnimatedTouchableOpacity>
    ) : null
  }, [isVisible, activeTablesCount])
})
