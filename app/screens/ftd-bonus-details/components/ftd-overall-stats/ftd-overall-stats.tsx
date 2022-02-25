import React from 'react'
import { Text, View } from 'react-native'
import { addCommasToNumber, DATE_FORMAT, fixedToDecimal, getMomentDateFormat, images } from '@utils'
import { CustomImage } from '@components'

import { styles } from './ftd-overall-stats-styles'

type Props = {
  expiringOn: string | undefined,
  lockedBonus: number | undefined,
  expiredBonus: number | undefined
}
export const FTDOverallStats = (props: Props) => {
  const { expiringOn = '', lockedBonus = 0, expiredBonus = 0 } = props
  return (
    <View style={styles.Container}>
      <View>
        <CustomImage source={images['released-bonus']} style={styles.ImageContainer} />
      </View>
      <View style={styles.ContentContainer}>
        <Text style={styles.UnlockedText}>
          ₹ {addCommasToNumber(fixedToDecimal((expiredBonus || lockedBonus), 2, true))}
        </Text>
        {
          expiringOn
            ? <Text style={styles.ExpiresOn}>
              {expiredBonus ? 'Expired on' : 'Expires on'} <Text style={styles.ExpiringOn}>{getMomentDateFormat(expiringOn, DATE_FORMAT.Do_MMM_YYYY_HH_mm_A)}</Text>
            </Text>
            : null
        }
      </View>
    </View>
  )
}
