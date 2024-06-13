import { useTheme } from '@theme'
import { makeStyles } from './transfer-success-button.styles'
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ViewStyle } from 'react-native'
import React, { useEffect } from 'react'
import { animateTiming } from '@utils'
import { TRANSFER_BUTTON_ANIMATION_DURATION } from '../../constants'
import { ReanimatedCustomImage } from '@components'
import { getImage } from '@assets'

export const TransferSuccessButton = ({ onShow, onHide }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animationTimeline = useSharedValue(0, true)

  const backgroundStyle = useAnimatedStyle(() => {
    const visibility = interpolate(animationTimeline.value, [0, 1, 3, 4], [0, 1, 1, 0], Extrapolation.CLAMP)
    return {
      transform: [{ scale: visibility }],
      opacity: visibility,
    } as ViewStyle
  })

  const imageStyle = useAnimatedStyle(() => {
    const visibility = interpolate(animationTimeline.value, [1, 2, 3, 4], [0, 1, 1, 0], Extrapolation.CLAMP)
    return {
      transform: [{ scale: visibility }],
      opacity: visibility,
    }
  })

  useEffect(() => {
    (async () => {
      await animateTiming(animationTimeline, 2, { duration: TRANSFER_BUTTON_ANIMATION_DURATION, easing: Easing.linear })
      onShow()
      await animateTiming(animationTimeline, 4, { duration: TRANSFER_BUTTON_ANIMATION_DURATION, easing: Easing.linear })
      onHide()
    })()
  }, [])

  return (
    <Animated.View style={[styles.TransferButtonSuccessBackground, backgroundStyle]}>
      <ReanimatedCustomImage source={getImage('tick_green')} style={[styles.TransferButtonSuccessImage, imageStyle]} />
    </Animated.View>
  )
}
