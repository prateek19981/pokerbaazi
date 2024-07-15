import React, { useCallback, useEffect } from 'react'

import { CustomView } from '@components'
import { Device } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './ofc-reward-shimmer.style'
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated'
import { ViewStyle } from 'react-native'

const ANIMATION_WIDTH = Device.screenWidth + 60

export const OfcRewardShimmer = React.memo(({ slideAnimationStyle }: { slideAnimationStyle?: ViewStyle }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const width = useSharedValue(ANIMATION_WIDTH, true)

  const animateStyle = useAnimatedStyle(() => {
    return {
      height: '150%',
      width: width.value,
      flexDirection: 'row',
      justifyContent: 'flex-end'
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    width.value = 0
    width.value = withRepeat(withTiming(ANIMATION_WIDTH, { duration: 2500 }), -1)
  }, [])

  useEffect(() => {
    animateAgain()
  }, [])

  return (
    <CustomView style={styles.SlideAnimationContainer}>
      <Animated.View style={animateStyle}>
      <CustomView style={[styles.SlideAnimation, styles.SlimAnimation, slideAnimationStyle]} />
        <CustomView style={[styles.SlideAnimation, slideAnimationStyle]} />
      </Animated.View>
    </CustomView>
  )

})
