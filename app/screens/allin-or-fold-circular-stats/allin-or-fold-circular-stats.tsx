import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CircularProgress } from '@components'
import { colors } from '@theme'
import { styles } from './allin-or-fold-circular-stats.styles'

interface AllinOrFoldStatsProps {
   stats: Array<any>
}

export const AllinOrFoldCircularStats = observer( ( props: AllinOrFoldStatsProps ) => {
  const { stats } = props

  return (
    <View style={styles.Container}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.StatContainer}>
          <Text style={styles.TitleText}>{stat.title}</Text>
          <CircularProgress
            size={54}
            width={5}
            fill={stat.value}
            renderCap={() => (
              <View style={styles.ValueContainer}>
                <Text style={styles.ValueText}>{`${stat.value}%`}</Text>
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
