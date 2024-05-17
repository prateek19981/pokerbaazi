import { CustomImageBackground, CustomView } from '@components'
import { useTheme } from '@theme'
import React, { useCallback, useEffect } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { makeStyles } from './instant-withdrawal.styles'
import { getImage } from '@assets'

export const InstantWithdrawTagAnimation = ({ showLineThrough }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const translateX = useSharedValue(150)

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    }
  })

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
      opacity: translateX.value < 10 ? 1 : 0,
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    translateX.value = 150
    translateX.value = withTiming(0, { duration: 1500 })
  }, [])

  useEffect(() => {
    animateAgain()
  }, [])

  return (
    <CustomView style={styles.InstantWithdrawTagContainer}>
      <Animated.View style={animatedStyle}>
        <CustomImageBackground
          source={getImage('instant_withdraw_background') }
          style={styles.InstantWithdrawBackground}
          resizeMode={'stretch'}
        >
          <Animated.Text style={[textAnimatedStyle, styles.InstantWithdrawText, showLineThrough && styles.LineThrough]}>
            {'Instant Withdrawal'}
          </Animated.Text>
        </CustomImageBackground>
      </Animated.View>
    </CustomView>
  )
}
