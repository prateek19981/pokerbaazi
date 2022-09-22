import React from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'
import { CardView } from '../../card-view'
import { CylindricalProgressBar } from '../../cylindrical-progress-bar'
import { CustomText } from '../../custom-native-components'

import { UserHandStatsProps } from './user-hand-stats.props'
import { makeStyles } from './user-hand-stats.styles'

export const UserHandStats: React.FunctionComponent<UserHandStatsProps> = (props) => {
  const { orientation, data } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CardView style={styles.Container}>
      <View style={styles.BetInfoContainer}>
        {data.map((item, index) => {
          return (
            <View key={index} style={styles.BetInfo}>
              <View style={styles.BulletContainer}>
                <View style={[styles.Bullet, { backgroundColor: item.color }]}></View>
                <CustomText style={styles.BetType}>{item.text}</CustomText>
              </View>
            </View>
          )
        })}
      </View>
      <View style={orientation ? styles.BetProgressContainerVertical : styles.BetProgressContainerHorizontal}>
        {data.map((item, index) => {
          const progress = item.progress.split('%')[0]
          return (
            <CylindricalProgressBar
              key={index}
              progress={progress}
              height={132}
              backgroundColor={item.backgroundColor}
              showPercentage={true}
              orientation={orientation}
            />
          )
        })}
      </View>
    </CardView>
  )
}
