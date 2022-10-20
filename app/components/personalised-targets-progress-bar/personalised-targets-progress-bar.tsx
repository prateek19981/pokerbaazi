import React from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { colors } from '@theme'
import { CustomImageBackground } from '@components'
import { images } from '@utils'

import { styles } from './personalised-targets-progress-bar.styles'

type ProgressBarProps = {
  progressPercentage: number
  progressBackgroundColor?: string
}

export const PersonalisedTargetsProgressBar = (props: ProgressBarProps) => {
  const { progressPercentage = 0, progressBackgroundColor } = props

  const progress = Math.min(Math.max(progressPercentage, 0), 100)

  const ProgressIndicator = () => (
    <View style={styles.ProgressIndicator}>
      <CustomImageBackground source={images.milestone_coin_shadow} style={styles.CoinShadow} >
        <View style={styles.ProgressCoin} />
      </CustomImageBackground>
    </View>
  )

  return (
    <View style={[styles.Container, progressBackgroundColor ? { backgroundColor: progressBackgroundColor } : null]}>
      <LinearGradient
        colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
        style={[styles.Progress, { width: `${progress}%` }]}
      />
      {progress < 100 ? <ProgressIndicator /> : null}
    </View>
  )
}
