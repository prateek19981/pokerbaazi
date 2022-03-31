import { CardView } from '../../card-view'
import { CylindricalProgressBar } from '../../cylindrical-progress-bar'
import { useTheme } from '@theme'
import React from 'react'
import { View, Text } from 'react-native'
import { makeStyles } from './user-hand-stats.styles'
import { UserHandStatsProps } from './user-hand-stats.props'

export const UserHandStats: React.FunctionComponent<UserHandStatsProps> = (props) => {
  const { orientation, data } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
        <CardView style={styles.Container}>
            <View style={styles.BetInfoContainer}>
                {data.map((item, index) => {
                  return (
                        <View key = {index} style={styles.BetInfo}>
                            <View style={styles.BulletContainer}>
                                <View style={[styles.Bullet, { backgroundColor: item.color }]}></View>
                                <Text style={styles.BetType}>{item.text}</Text>
                            </View>
                        </View>
                  ) }
                )}
            </View>
            <View style={[styles.BetProgressContainer, { flexDirection: orientation ? 'column' : 'row' }]}>
                {data.map((item, index) => {
                  const progress = item.progress.split('%')[0]
                  return (
                        <CylindricalProgressBar key = {index} progress={progress} height={132} backgroundColor={item.backgroundColor} showPercentage={true} orientation={orientation}/>
                  ) }
                )}
            </View>
        </CardView>
  )
}
