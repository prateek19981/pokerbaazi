import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import { Text, TouchableOpacity, InteractionManager, ViewStyle, Animated, Easing } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Device, trackCustomEvent } from '@utils'
import { colors, Icon } from '@theme'
import { styles } from './active-table-badge.style'
import { translate } from '../../i18n'
import * as Haptics from 'expo-haptics'
const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

interface ActiveTableBadgeProps {}

const BottomTabScreens = [
  'Home', 'Refer & Earn', 'Transactions', 'Friends Invited', 'Winners', 'Cashier', 'More', // Lobby Screens
  'HomeTourneyDetails', 'Details', 'Entries', 'Prize', 'Tables' // Tourney Details Tabs
]

const NormalScreens = [
  'HomeCashGames', 'HomeCashGamesItemModal', // Cash Games
  'HomeTourney', 'TAB1', 'TAB2', 'TAB3', 'TAB4', 'HomeTourneyRegistered', // Tournament Screens
  'HomePrivateGames'
]

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()

  const turnIndicatorOpacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(0)).current

  const authDetails = store.AuthDetails
  const currentRouteName = store.NavigationState.currentRouteName
  const openTables = store.PokerTables.openTables.filter(table => !table.exitInProgress)

  const activeTablesCount = openTables.length
  const isUserTurn = openTables.filter(table => table.userTabTimer).length > 0
  const isTableFocused = currentRouteName?.startsWith('table-')

  const isUserTurnOnInActiveTable = openTables.filter(
    table => table.userTabTimer && (isTableFocused ? table !== store.PokerTables.activeTable : true)
  ).length > 0

  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isAllowedScreen = isBottomTab || NormalScreens.includes(currentRouteName)
  const isVisible = isAllowedScreen && activeTablesCount && !isTableFocused

  const screenNavigationEventName = translate(`trackingEventNames.screenNavigation`)
  const buttonClickEventName = translate(`trackingEventNames.buttonClick`)

  const openGameTables = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      const buttonEventData = { "button_name": "Active Tables" }
      const eventData = { "screen_name": "PokerTableMain" }
      trackCustomEvent(authDetails, buttonClickEventName, buttonEventData).then(() => {})
      trackCustomEvent(authDetails, screenNavigationEventName, eventData).then(() => {})
      navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null, disableAnimation: true } })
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
      easing: Easing.linear,
      useNativeDriver: true
    }).start()
  }, [isBottomTab])

  useEffect(() => {
    if (isUserTurnOnInActiveTable) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).then()
    }
  }, [isUserTurnOnInActiveTable])

  return useMemo(() => {
    return isVisible ? (
      <AnimatedTouchableOpacity style={[styles.OpenTable, { transform: [{ translateY }] }]} onPress={openGameTables} activeOpacity={0.6}>
        <Text style={styles.OpenTableText}>{activeTablesCount} Active Table{activeTablesCount > 1 && 's'}</Text>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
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
