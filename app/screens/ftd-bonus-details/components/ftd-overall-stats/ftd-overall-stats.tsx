import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { addCommasToNumber, DATE_FORMAT, fixedToDecimal, formatDate, images } from '@utils'

import { styles } from './ftd-overall-stats-styles'
import { getImage } from '@assets'

type Props = {
  expiringOn: string | undefined
  lockedBonus: number | undefined
  expiredBonus: number | undefined
}
export const FTDOverallStats = (props: Props) => {
  const { expiringOn = '', lockedBonus = 0, expiredBonus = 0 } = props
  return (
    <View style={styles.Container}>
      <View>
        <CustomImage source={getImage('released_bonus')} style={styles.ImageContainer} />
      </View>
      <View style={styles.ContentContainer}>
        <CustomText style={styles.UnlockedText}>
          ₹ {addCommasToNumber(fixedToDecimal(expiredBonus || lockedBonus, 2, true))}
        </CustomText>
        {
          expiringOn ? (
            <CustomText style={styles.ExpiresOn}>
              {expiredBonus ? 'Expired on' : 'Expires on'}{' '}
              <CustomText style={styles.ExpiringOn}>{formatDate(expiringOn, DATE_FORMAT.Do_MMM_YYYY_HH_mm_A)}</CustomText>
            </CustomText>
          ) : null
        }
      </View>
    </View>
  )
}
