import { useStores } from '@models'
import { Device, trackCustomEvent } from '@utils'
import * as React from 'react'
import { FunctionComponent, useCallback, useEffect, useRef } from 'react'
import { Text, TouchableOpacity, InteractionManager, ViewStyle } from 'react-native'
import { styles } from './active-table-badge.style'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { translate } from '../../i18n'
import { observer } from 'mobx-react-lite'
import Reanimated, { Easing } from 'react-native-reanimated'

interface ActiveTableBadgeProps {
    style?: ViewStyle
}

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = observer(props => {
  const { style } = props

  const store = useStores()
  const navigation = useNavigation()
  const authDetails = store.AuthDetails

  const turnIndicatorOpacity = useRef(new Reanimated.Value(1)).current

  const activeTables = store.PokerTables.openTables.filter(table => !table.exitInProgress)
  const isUserTurn = store.PokerTables.openTables.filter(table => table.userTabTimer).length > 0

  const activeTablesCount = activeTables.length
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

  return activeTablesCount ? (
    <TouchableOpacity style={[styles.OpenTable, { bottom: 25 + (Device.insetBottom / 2) }, style]} onPress={openGameTables} activeOpacity={0.6}>
      <Text style={styles.OpenTableText}>{activeTablesCount} Active Table{activeTablesCount > 1 && 's'}</Text>
      <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
      <Reanimated.View style={[
        styles.UserTurnNotification,
        { opacity: turnIndicatorOpacity, transform: [{ scale: turnIndicatorOpacity }] }
      ]}>
        <Text style={styles.Exclamation}>!</Text>
      </Reanimated.View>
    </TouchableOpacity>
  ) : null
})
