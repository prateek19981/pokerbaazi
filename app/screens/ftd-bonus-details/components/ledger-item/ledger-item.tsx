import React from 'react'
import { View } from 'react-native'

import { CustomText } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate } from '@utils'
import { GameVariantColorPresets, GameVariants, LedgerItemType } from '@constants'

import { styles } from './ledger-item-styles'

type Props = {
  data: LedgerItemType
}

export const LedgerItem = (props: Props) => {
  const { data } = props
  return (
    <View style={styles.Container}>
      <View style={styles.RowContainer}>
        <View style={styles.ColumnContainer}>
          <View style={styles.GameTypeColumn}>
            <View style={[styles.GameTypeTextContainer, GameVariantColorPresets[data.gameType]]}>
              <CustomText style={styles.GameTypeText}>{GameVariants[data.gameType]?.toUpperCase() || ''}</CustomText>
            </View>
            <CustomText style={styles.DateText}>{formatDate(data.date, DATE_FORMAT.Do_MMM_YYYY_HH_mm_A)}</CustomText>
          </View>
        </View>
        <View style={styles.GenericColumn}>
          <CustomText style={styles.GenericColumnText}>{data.blinds}</CustomText>
        </View>
        <View style={styles.GenericColumn}>
          <CustomText style={styles.GenericColumnText}>{convertNumberToCommasKLC(data.buyIn)}</CustomText>
        </View>
        <View style={styles.GenericColumn}>
          <CustomText style={styles.GenericColumnText}>{convertNumberToCommasKLC(data.unlockedBonus)}</CustomText>
        </View>
      </View>
      <View style={styles.Divider} />
    </View>
  )
}
