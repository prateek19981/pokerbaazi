import React from 'react'
import { addCommasToNumber } from '@utils'
import { View } from 'react-native'
import { EarningTileProps } from '../../types'
import { styles } from './earning-tile.styles'
import { CustomText } from '@components'

export const EarningTile: React.FC<EarningTileProps> = ({ title, amount = 0 }) => (
  <View style={styles.Container}>
    <CustomText style={styles.Amount}>₹{addCommasToNumber(amount)}</CustomText>
    <View style={styles.FlexRow}>
      <CustomText style={styles.Title}>{title}</CustomText>
    </View>
  </View>
)
