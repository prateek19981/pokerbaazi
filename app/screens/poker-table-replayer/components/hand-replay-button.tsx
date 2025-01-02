import { CustomText, CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'
import React, { useEffect } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, cancelAnimation, withRepeat, withTiming, withSequence, withDelay } from 'react-native-reanimated'
import { styles, AnimatedButtonSize } from './hand-replay-button.styles'

interface Props {
  style: any
  onPress: () => void
  animate?: boolean
  shortButton?: boolean
}

const HandReplayText = 'Replay Hand'

export const HandReplayButton: React.FC<Props> = ({ style, onPress, animate = false, shortButton = false }) => {
  const animatedValue = useSharedValue(1, true)

  const  startAnimation = (): void => {
    animatedValue.value = withRepeat(withSequence(withTiming(1.2, { duration: 1000 }), withDelay(100, withTiming(1, { duration: 0 }))), -1)
  }

  const stopAnimation = (): void =>  {
    cancelAnimation(animatedValue)
  }

  useEffect((): any => {
    if (animate) {
      startAnimation()
      return stopAnimation
    }
  }, [animate])

  const animatedStyle = useAnimatedStyle(() => ({
    height: AnimatedButtonSize * animatedValue.value
  }))

  return (
    <CustomTouchableOpacity style={[styles.Container, style]} onPress={onPress}>
      {!shortButton && (
        <View style={styles.HandReplayTextContainer}>
          <CustomText style={styles.HandReplayText}>{HandReplayText}</CustomText>
        </View>
      )}
      <View style={[styles.PlayButtonContainer, shortButton && styles.PlayButtonContainerShort]}>
        <Animated.View style={[styles.PlayButtonAnimatedContainer, animatedStyle]}>
          <View style={styles.PlayButton}>
            <Icon name="media-play" size={shortButton ? 14 : 10} color={colors.palette.white} />
          </View>
        </Animated.View>
      </View>
    </CustomTouchableOpacity>
  )
}
