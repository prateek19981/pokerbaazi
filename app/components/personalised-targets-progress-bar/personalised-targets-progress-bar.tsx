import React, { useEffect } from 'react'
import { View } from 'react-native'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'

import { colors } from '@theme'
import { CustomLinearGradient, CustomImageBackground } from '@components'
import { images, animateTiming } from '@utils'

import { styles } from './personalised-targets-progress-bar.styles'
import { Device } from '@baazi-games/rn-utils-device'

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
  const AnimatedLinearGradient = Animated.createAnimatedComponent(CustomLinearGradient)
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

  if (Device.isDebug) {
    return null
  }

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
            <CustomLinearGradient
              colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
              style={[styles.Progress, { width: `${progress || 0.0001}%` }]}
            />
            {progress < 100 && showProgressIndicator ? <ProgressIndicator /> : null}
          </View>
        )
      }
    </>
  )
}
