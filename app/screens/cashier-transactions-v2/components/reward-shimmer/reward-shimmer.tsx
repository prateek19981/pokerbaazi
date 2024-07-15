import React, { useCallback, useEffect } from 'react'

import { Device } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './reward-shimmer.styles'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { CustomView } from '@components'

const ANIMATION_WIDTH = Device.screenWidth + 60

export const RewardShimmer = React.memo(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const width = useSharedValue(ANIMATION_WIDTH, true)

  const animateStyle = useAnimatedStyle(() => {
    return {
      height: '100%',
      width: width.value,
      flexDirection: 'row',
      justifyContent: 'flex-end'
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    width.value = 0
    width.value = withTiming(ANIMATION_WIDTH, { duration: 2000 })
  }, [])

  useEffect(() => {
    animateAgain()
  }, [])

  return (
    <CustomView style={styles.SlideAnimationContainer}>
      <Animated.View style={animateStyle}>
        <CustomView style={styles.SlideAnimation} />
        <CustomView style={styles.SlideAnimation} />
      </Animated.View>
    </CustomView>
  )
})
