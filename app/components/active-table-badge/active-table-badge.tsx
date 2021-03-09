import { useStores } from '@models'
import { Device, trackCustomEvent } from '@utils'
import * as React from 'react'
import { FunctionComponent, useCallback } from 'react'
import { Text, TouchableOpacity, InteractionManager } from 'react-native'
import { styles } from './active-table-badge.style'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { translate } from '../../i18n'

interface ActiveTableBadgeProps {
    style?: object
}

export const ActiveTableBadge: FunctionComponent<ActiveTableBadgeProps> = ({ style = {} }) => {
  const store = useStores()
  const navigation = useNavigation()
  const authDetails = store.AuthDetails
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

  const numberOfTables = store.PokerTables.openTables.length
  return numberOfTables ? (
    <TouchableOpacity style={[styles.OpenTable, { bottom: 25 + (Device.insetBottom / 2) }, style]} onPress={openGameTables} activeOpacity={0.6}>
      <Text style={styles.OpenTableText}>{numberOfTables} Active Table{numberOfTables > 1 && 's'}</Text>
      <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
    </TouchableOpacity>
  ) : null
}
