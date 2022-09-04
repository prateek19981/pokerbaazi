import React from 'react'
import { View } from 'react-native'

import { CustomText } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './cashier-section-header.styles'
import { SectionHeaderProps } from './cashier-section-header.props'

export const CashierSectionHeader: React.FunctionComponent<SectionHeaderProps> = (props) => {
  const { title, amount = null } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.SectionHeader}>
      <View style={styles.CashBalanceTitle}>
        <CustomText style={styles.StaticText}>{title}</CustomText>
      </View>

      {
        amount !== null &&
        <View style={styles.CashBalanceValue}>
          <CustomText style={styles.BalanceText}>
            {`\u20B9${convertNumberToCommasKLC(amount, false, true)}`}
          </CustomText>
        </View>
      }
    </View>
  )
}
