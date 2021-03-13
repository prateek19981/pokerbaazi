import { useStores } from '@models'
import { Device, trackCustomEvent } from '@utils'
import * as React from 'react'
import { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import { Text, TouchableOpacity, InteractionManager, ViewStyle } from 'react-native'
import { styles } from './active-table-badge.style'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { translate } from '../../i18n'
import { observer } from 'mobx-react-lite'
import Reanimated, { Easing } from 'react-native-reanimated'
const ReanimatedTouchableOpacity = Reanimated.createAnimatedComponent(TouchableOpacity)

interface ActiveTableBadgeProps {}

const ActiveTableBadgeScreens = [
  'Home', 'Rewards', 'Winners', 'Cashier', 'More', // Lobby Screens
  'AllTourneysList', 'SatelliteList', 'NlpList', 'PlsList', // Tourney Screens
  'FreerollsTourney', 'FreerollsGames', // Freerolls Screens
  'HomeCashGames',
  'HomePrivateGames',
]

const BottomTabScreens = [
  'Home', 'Rewards', 'Winners', 'Cashier', 'More', // Lobby Screens
]

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()

  const turnIndicatorOpacity = useRef(new Reanimated.Value(0)).current
  const translateY = useRef(new Reanimated.Value(0)).current

  const authDetails = store.AuthDetails
  const currentRouteName = store.NavigationState.currentRouteName
  const activeTables = store.PokerTables.openTables.filter(table => !table.exitInProgress)
  const isUserTurn = store.PokerTables.openTables.filter(table => table.userTabTimer).length > 0
  const activeTablesCount = activeTables.length

  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isVisible = activeTablesCount && ActiveTableBadgeScreens.includes(currentRouteName)

  const screenNavigationEventName = translate(`trackingEventNames.screenNavigation`)
  const buttonClickEventName = translate(`trackingEventNames.buttonClick`)

  const openGameTables = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      const buttonEventData = { "button_name": "Active Tables" }
      const eventData = { "screen_name": "PokerTableMain" }
      trackCustomEvent(authDetails, buttonClickEventName, buttonEventData).then(() => {})
      trackCustomEvent(authDetails, screenNavigationEventName, eventData).then(() => {})
      navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null } })
    })
  }, [])

  useEffect(() => {
    Reanimated.timing(turnIndicatorOpacity, {
      toValue: isUserTurn ? 1 : 0,
      duration: 100,
      easing: Easing.linear
    }).start()
  }, [isUserTurn])

  useEffect(() => {
    Reanimated.timing(translateY, {
      toValue: isBottomTab ? -45 : 0,
      duration: 100,
      easing: Easing.linear
    }).start()
  }, [isBottomTab])

  return useMemo(() => {
    return isVisible ? (
      <ReanimatedTouchableOpacity style={[styles.OpenTable, { transform: [{ translateY }] }]} onPress={openGameTables} activeOpacity={0.6}>
        <Text style={styles.OpenTableText}>{activeTablesCount} Active Table{activeTablesCount > 1 && 's'}</Text>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
        <Reanimated.View style={[
          styles.UserTurnNotification,
          { opacity: turnIndicatorOpacity, transform: [{ scale: turnIndicatorOpacity }] }
        ]}>
          <Text style={styles.Exclamation}>!</Text>
        </Reanimated.View>
      </ReanimatedTouchableOpacity>
    ) : null
  }, [isVisible, activeTablesCount])
})
