import React, { useCallback, useEffect } from 'react'

import { Device } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './pt-shimmer.styles'
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated'
import { CustomView } from '@components'
import { ViewStyle } from 'react-native'

const ANIMATION_WIDTH = Device.screenWidth + 60

interface PtShimmerProps {
  count?: number
  shimmerStyle?: ViewStyle
  duration?: number
  animationWidth?: number
}

export const PtShimmer = React.memo((props: PtShimmerProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { count = 1, shimmerStyle = {}, duration = 2000, animationWidth = ANIMATION_WIDTH } = props

  const width = useSharedValue(animationWidth, true)

  const animateStyle = useAnimatedStyle(() => ({
    height: '100%',
    width: width.value,
    flexDirection: 'row',
    justifyContent: 'flex-end'
  }))

  const animateAgain = useCallback(() => {
    'worklet'
    width.value = 0
    width.value = withRepeat(withTiming(animationWidth, { duration: duration }), count)
  }, [])

  useEffect(() => {
    animateAgain()
  }, [])

  return (
    <CustomView style={styles.SlideAnimationContainer}>
      <Animated.View style={animateStyle}>
        <CustomView style={[styles.SlideAnimation, shimmerStyle]} />
        <CustomView style={[styles.SlideAnimation, styles.SlideAnimationSmall, shimmerStyle]} />
      </Animated.View>
    </CustomView>
  )
})
