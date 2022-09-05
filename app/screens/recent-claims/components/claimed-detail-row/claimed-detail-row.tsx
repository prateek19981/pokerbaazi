import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'

import { makeStyles } from './claimed-detail-row.styles'
import { useTheme } from '@theme'

export interface ClaimedDetailRowProps {
  claimDate: string,
  coins: string,
  commission: number,
  hands: number,
  targetName: string
}

const ClaimedDetailRow: React.FunctionComponent<ClaimedDetailRowProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { claimDate, coins, commission, hands, targetName } = props
  const date = new Date(claimDate)

  return (
    <View style={styles.Container}>
    <View style={styles.LeftContainer}>
      <Text style={styles.Heading}>{targetName}</Text>
      <Text style={styles.Subheading}>{convertNumberToCommasKLC(coins)} coins + {hands} Hands</Text>
      <Text style={styles.Date}>{formatDate(date, DATE_FORMAT.Do_MMM + ' ' + DATE_FORMAT.YYYY)}</Text>
    </View>
    <View style={styles.RightContainer}>
      <Text style={{ ...styles.Heading, ...styles.LeftBorder }}>{convertNumberToCommasKLC(commission)} COMMISSION</Text>
    </View>
    </View>
  )
}

export const ClaimedDetailItem: React.FunctionComponent<ClaimedDetailRowProps> = memo(ClaimedDetailRow)
