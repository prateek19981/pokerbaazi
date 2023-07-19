import React, { forwardRef, Ref, useEffect } from 'react'
import { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated'
import { styles } from './timer.styles'
import { ReanimatedCustomImage } from '../../../../../../components'
import { images } from '../../../../../../utils'

export interface TimerRef {
}

export interface TimerProps {
}

const config = {
  duration: 1000,
  easing: Easing.linear,
}

export const Timer = forwardRef((props: TimerProps, ref: Ref<TimerRef>) => {

  const rotation = useSharedValue(0, true)

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, config), -1)
    return () => cancelAnimation(rotation)
  }, [])

  const timerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotateZ: `${rotation.value}deg` }]
    }
  }, [rotation.value])

  return (
    <ReanimatedCustomImage source={images.timer} style={[styles.AvatarHighlight, timerStyle]} />
  )
})
