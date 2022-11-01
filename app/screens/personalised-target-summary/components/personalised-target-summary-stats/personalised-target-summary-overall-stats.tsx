import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { addCommasToNumber, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { styles } from './personalised-target-summary-overall-stats.styles'

export const PersonalisedTargetSummaryOverallStats = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { totalTicketsAmount = 0, totalRccAmount = 0, totalRcbAmount = 0, totalCashAmount = 0 } = store.PersonalisedTargetStore

  const stats = [
    { key: 'tickets', title: 'Tickets', amount: totalTicketsAmount },
    { key: 'rcc', title: 'RCC', amount: totalRccAmount },
    { key: 'rcb', title: 'RCB', amount: totalRcbAmount },
    { key: 'cash', title: 'Cash', amount: totalCashAmount },
  ]

  const handleTicketsOnPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.TICKET_WINNINGS_CLICKED, store.AuthStore)
    navigation.navigate('PersonalisedTargetsAllTickets')
  }).current

  return (
    <View style={styles.Container}>
      {stats.map((stat) => {
        if (stat.amount) {
          const showInfoIcon = stat.key === 'tickets'
          return (
            <View key={`stat-${stat.key}`}>
              <CustomText style={styles.DisplayAmount}>{`₹ ${addCommasToNumber(stat.amount)}`}</CustomText>
              <CustomTouchableOpacity style={styles.StatContainer} onPress={handleTicketsOnPress} disabled={!showInfoIcon}>
                <CustomText style={styles.StatTitle}>{stat.title}</CustomText>
                {showInfoIcon ? <Icon name={'info-icon-cashier'} color={colors.palette.grey050} size={16} style={styles.InfoIcon} /> : null}
              </CustomTouchableOpacity>
            </View>
          )
        }
        return null
      })}
    </View>
  )
})
