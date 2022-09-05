import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CircularProgress, CustomText } from '@components'
import { colors } from '@theme'
import { styles } from './allin-or-fold-circular-stats.styles'

interface AllinOrFoldStatsProps {
   stats: Array<any>
}

export const AllinOrFoldCircularStats = observer((props: AllinOrFoldStatsProps) => {
  const { stats } = props

  return (
    <View style={styles.Container}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.StatContainer}>
          <CustomText style={styles.TitleText}>{stat.title}</CustomText>
          <CircularProgress
            size={27}
            width={5}
            value={stat.value}
            renderCap={() => (
              <View style={styles.ValueContainer}>
                <CustomText style={styles.ValueText}>{`${stat.value}%`}</CustomText>
              </View>
            )}
            rotation={0}
            tintColor={stat.color}
            backgroundColor={colors.palette.blue48}
          />
        </View>
      ))}
    </View>
  )
})
