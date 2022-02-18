import React from 'react'
import { View, Text } from 'react-native'

import { convertNumberToCommasKLC, DATE_FORMAT, getMomentDateFormat } from '@utils'
import { LedgerItemType } from '../../models'
import { styles } from './ledger-item-styles'
import { GameVariants } from '@constants'

type Props = {
  data: LedgerItemType
}

export const LedgerItem = (props: Props) => {
  const { data } = props
  return (
    <View style={styles.Container}>
      <View >
        <View style={styles.RowContainer}>
          <View style={styles.ColumnContainer}>
            <View style={styles.GameTypeColumn}>
              <View style={styles.GameTypeTextContainer}>
                <Text style={styles.GameTypeText}>
                  {GameVariants[data.gameType]}
                </Text>
              </View>
              <Text
                style={styles.DateText}
              >
                {getMomentDateFormat(data.date, DATE_FORMAT.Do_MMM_YYYY_HH_mm_A)}
              </Text>
            </View>
          </View>
          <View style={styles.GenericColumn}>
            <Text
              style={styles.GenericColumnText}
            >
              {data.blinds}
            </Text>
          </View>
          <View style={styles.GenericColumn}>
            <Text
              style={styles.GenericColumnText}
            >
              {convertNumberToCommasKLC(data.buyIn)}
            </Text>
          </View>
          <View style={styles.GenericColumn}>
            <Text
              style={styles.GenericColumnText}
            >
              {convertNumberToCommasKLC(data.unlockedBonus)}
            </Text>
          </View>
        </View>
        <View style={styles.Divider}/>
      </View>
    </View>
  )
}
