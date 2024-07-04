import { CustomSvg } from '@utils'
import React, { useEffect } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { makeStyles } from './vertical-progress-bar.styles'

import { getImage } from '@assets'
import { CustomImage } from '@components'
import { colors } from '@theme'
import { REWARD_STATUS } from '../../ofc-promotion-screen/ofc-promotion-screen'

const AnimatedSvg = Animated.createAnimatedComponent(CustomSvg.Svg)

export const VerticalProgressBar = ({ item, index, lastIndex, vProgressPercentage }) => {
  const animatedGreen1Height = useSharedValue('0%', true)
  const arrowPos = useSharedValue(-5, true)
  const scale = useSharedValue(1, true)
  const styles = makeStyles(colors)

  const animatedGreen1ProgressStyle = useAnimatedStyle(() => {
    return {
      height: withDelay(1500, withTiming(animatedGreen1Height.value, { duration: 1000 }))
    }
  })
  const animatedArrow = useAnimatedStyle(() => {
    return {
      top: withDelay(1500, withTiming(arrowPos.value, { duration: 1000 }))
    }
  })
  const animateProgressBar = () => {
    const duration = vProgressPercentage === 100 ? 0 : 1000
    animatedGreen1Height.value = withTiming(`${vProgressPercentage}%`, { duration })
    arrowPos.value = withTiming(109 * (Math.min(Math.max((5 + (0.5 * vProgressPercentage)), vProgressPercentage), 97) / 100), { duration })
    scale.value = withDelay(1000, withTiming(1.6, { duration: 500 }))
  }
  useEffect(() => {
    animateProgressBar()
  }, [vProgressPercentage])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: withTiming(scale.value, { duration: 200 }) }], // Animate scale from 1 to 2 over 500 milliseconds
    }
  })

  const isUnlocked = () => {
    return item.status !== REWARD_STATUS.LOCKED
  }
  return (
    <View style={[styles.VerticalProgress, { top: index * 118 }]}>
      {!lastIndex && (
        <View style={styles.ProgressLine}>
          {isUnlocked() && <Animated.View style={[styles.GreenProgress, animatedGreen1ProgressStyle]} />}
          <View style={styles.GreyProgressPlaceholder} />
        </View>
      )}
      {vProgressPercentage > 0 && vProgressPercentage < 100 && !lastIndex && (
        <Animated.View style={[styles.ArrowContainer, animatedArrow]}>
          <CustomImage source={getImage('arrow_send')} style={styles.Arrow} />
        </Animated.View>
      )}
      <AnimatedSvg key={index} style={[item.status === REWARD_STATUS.UNLOCKED ? animatedStyle : null, styles.PBCoinContainer]}>
        <CustomImage style={styles.PBIcon} source={getImage('coin_balance')} />
      </AnimatedSvg>
    </View>
  )
}
