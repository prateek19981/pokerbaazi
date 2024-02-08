import React from 'react'
import { images } from '@utils'
import { PrizePoolProps } from '../../types'
import { Text, View } from 'react-native'
import { CustomImage } from '@components'
import { styles } from './prize-pool.styles'
import { translate } from '@translate'

export const PrizePool: React.FC<PrizePoolProps> = ({ amount = 0, isScaled = false }) => {
  return (
    <View style={styles.Wrapper}>
      <CustomImage source={images['image_trophy']} style={styles.Icon} />
      <Text style={isScaled ? styles.PrizeTextScaled : styles.Prize}>
        {translate('common.rupee')}
        {amount}
      </Text>
    </View>
  )
}
