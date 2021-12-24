import React from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC } from '@utils'

import { makeStyles } from './cashier-section-header.styles'
import { SectionHeaderProps } from './cashier-section-header.props'
import { useTheme } from '@theme'

export const CashierSectionHeader: React.FunctionComponent<SectionHeaderProps> = (props) => {
  const { title, amount = null } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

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
