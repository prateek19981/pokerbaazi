import React, { useEffect } from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { colors } from '@theme'
import { CustomImageBackground } from '@components'
import { images } from '@utils'

import { styles } from './personalised-targets-progress-bar.styles'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'

type ProgressBarProps = {
  progressPercentage: number
  progressBackgroundColor?: string
  showProgressIndicator?: boolean
  isAnimated?: boolean
}

export const PersonalisedTargetsProgressBar = (props: ProgressBarProps) => {
  const { progressPercentage = 0, progressBackgroundColor, showProgressIndicator = true, isAnimated = false } = props
  const ANIMATION_DURATION = 500
  const progress = Math.min(Math.max(progressPercentage, 0), 100)
  const animatedProgress = useSharedValue(0)
  const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient)
  const animatedProgressStyle = useAnimatedStyle(() => {
    return {
      width: withDelay(ANIMATION_DURATION * 2, withTiming(`${(animatedProgress.value)}%`, {
        easing: Easing.linear,
      }))
    }
  })

  useEffect(() => {
    if (isAnimated) {
      animateTiming(animatedProgress, progressPercentage, { duration: ANIMATION_DURATION })
    }
  }, [progressPercentage, isAnimated, animatedProgress])

  const ProgressIndicator = () => (
    <View style={styles.ProgressIndicator}>
      <CustomImageBackground source={images.milestone_coin_shadow} style={styles.CoinShadow} >
        <View style={styles.ProgressCoin} />
      </CustomImageBackground>
    </View>
  )

  return (
    <>
      {
        isAnimated ? (
          <View style={[styles.Container, progressBackgroundColor ? { backgroundColor: progressBackgroundColor } : null]}>
              <AnimatedLinearGradient
                colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
                style={[styles.Progress, animatedProgressStyle]}
              />
              {progress < 100 && showProgressIndicator ? <ProgressIndicator /> : null}
          </View>
        ) : (
          <View style={[styles.Container, progressBackgroundColor ? { backgroundColor: progressBackgroundColor } : null]}>
            <LinearGradient
              colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
              style={[styles.Progress, { width: `${progress}%` }]}
            />
            {progress < 100 && showProgressIndicator ? <ProgressIndicator /> : null}
          </View>
        )
      }
    </>
  )
}
