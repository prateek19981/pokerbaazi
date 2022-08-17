import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import { Animated, Easing, InteractionManager, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { makeStyles } from './active-table-badge.style'
import { FREEROLL_PRACTICE_TABS } from '@constants'
import { Device } from '@baazi-games/rn-utils-device'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(CustomTouchableOpacity)

interface ActiveTableBadgeProps {}

const BottomTabScreens = [
  'Home', 'Refer & Earn', 'Transactions', 'Friends Invited', 'Winners', 'Cashier', 'More', // Lobby Screens
  'PokerSchoolPracticeGames', 'PokerSchoolHome', 'PokerSchoolCourses', 'PokerSchoolLearning', 'PokerSchoolFeeds' // School Lobby Screens
]

const NormalScreens = [
  'HomeCashGames', 'HomeCashGamesItemModal', // Cash Games
  'HomeTourney', 'TAB1', 'TAB2', 'TAB3', 'TAB4', 'HomeTourneyRegistered', // Tournament Screens
  FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name, // Freeroll Practice Screens
  'HomePrivateGames',
  'PokerSchoolFreeLessons', 'PokerSchoolIndividualCourse', 'PokerSchoolVideoPlayer', 'PokerSchoolFreeQuizzes' // School Screens
]

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  if (Device.isSchool) {
    BottomTabScreens.push(FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name)
  }

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const turnIndicatorOpacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(0)).current
  const opacity = useRef(new Animated.Value(1)).current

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
    InteractionManager.runAfterInteractions(() => {
      navigation.navigate('PokerTableMain', { openTableIds: null, disableAnimation: true })
      trackCustomEventFirebase(TRACK_EVENTS.ACTIVE_TABLE_BADGE_CLICKED, store.AuthStore)
    })
  }, [])

  useEffect(() => {
    Animated.timing(turnIndicatorOpacity, {
      toValue: isUserTurn ? 1 : 0,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true
    }).start()
  }, [isUserTurn])

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: isBottomTab ? -45 : 0,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true
    }).start()
  }, [isBottomTab])

  useEffect(() => {
    if (isUserTurn && isVibrationSelected) {
      AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Heavy)
    }
  }, [isUserTurn])

  useEffect(() => {
    const isOpen = store.AppStaticConfigStore.drawerStatus === 'open'

    Animated.timing(opacity, {
      toValue: isOpen ? 0 : 1,
      duration: 65,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true
    }).start()
  }, [store.AppStaticConfigStore.drawerStatus])

  return useMemo(() => {
    return isVisible ? (
      <AnimatedTouchableOpacity style={[styles.OpenTable, { transform: [{ translateY }], opacity }]} onPress={openGameTables} >
        <Text style={styles.OpenTableText}>{activeTablesCount} Active Table{activeTablesCount > 1 && 's'}</Text>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={styles.MR11}/>
        <Animated.View style={[
          styles.UserTurnNotification,
          { opacity: turnIndicatorOpacity, transform: [{ scale: turnIndicatorOpacity }] }
        ]}>
          <Text style={styles.Exclamation}>!</Text>
        </Animated.View>
      </AnimatedTouchableOpacity>
    ) : null
  }, [isVisible, activeTablesCount])
})
