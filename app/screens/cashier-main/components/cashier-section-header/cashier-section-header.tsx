import React from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC } from '@utils'

import { styles } from './cashier-section-header.styles'
import { SectionHeaderProps } from './cashier-section-header.props'

export const CashierSectionHeader: React.FunctionComponent<SectionHeaderProps> = (props) => {
  const { title, amount = null } = props

  return (
    <View style={styles.SectionHeader}>
      <View style={styles.CashBalanceTitle}>
        <Text style={styles.StaticText}>{title}</Text>
      </View>

      {
        amount !== null &&
        <View style={styles.CashBalanceValue}>
          <Text style={styles.BalanceText}>
            {`\u20B9${convertNumberToCommasKLC(amount, false, true)}`}
          </Text>
        </View>
      }
    </View>
  )
}
