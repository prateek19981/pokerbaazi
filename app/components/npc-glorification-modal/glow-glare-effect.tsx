import { getImage } from '@assets'
import { colors } from '@theme'
import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { makeStyles } from './glow-glare-effect.styles'

export const GlowGlareEffect = (): React.JSX.Element => {
  const styles = makeStyles(colors)
  const glowIntensity = useSharedValue(0)
  const glareIntensity = useSharedValue(0)
  const intervalRef = useRef<any>(null)

  const startGlareLoop = useRef((): void => {
    intervalRef.current = setInterval(() => {
      glareIntensity.value = withTiming(0.3, { duration: 800, easing: Easing.linear }, () => {
        glareIntensity.value = withTiming(1, { duration: 800, easing: Easing.linear })
      })
    }, 2400)
  }).current

  useEffect(() => {
    glowIntensity.value = withTiming(1, { duration: 1500, easing: Easing.linear }, (isFinished) => {
      if (isFinished) {
        glareIntensity.value = withTiming(
          1,
          { duration: 800, easing: Easing.linear },
          (isFinish2) => isFinish2 && runOnJS(startGlareLoop)()
        )
      }
    })
    return (): void => intervalRef && clearInterval(intervalRef.current)
  }, [])

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowIntensity.value,
    transform: [{ scale: glowIntensity.value }] // Adjust scale for more noticeable effect
  }))

  const glareStyle = useAnimatedStyle(() => ({
    opacity: glareIntensity.value,
    transform: [{ scale: glareIntensity.value }] // Add rotation for glare effect
  }))

  return (
    <View style={styles.container}>
      <Animated.Image source={getImage('image_npc_congrats_glow')} style={[styles.glow, glowStyle]} resizeMode={'contain'} />
      <Animated.Image source={getImage('image_npc_congrats_glare')} style={[styles.glare, glareStyle]} resizeMode={'contain'} />
    </View>
  )
}
