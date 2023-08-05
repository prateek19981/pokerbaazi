import { Icon } from '@components'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/core'
import { colors } from '@theme'
import React, { useCallback, useEffect, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated, { cancelAnimation, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated'
import { styles } from './hand-history-animated-button.styles'

interface Props {
    style?: any
    onPress: () => void
    testID?: string
}

const AnimatedIcon = Animated.createAnimatedComponent(Icon)

export const HandHistoryAnimatedButton: React.FC<Props> = ({ testID, style, onPress }) => {
  const [playIconVisible, setPlayIconVisible] = useState(false)

  const iconSize = useSharedValue(10)
  const iconOpacity = useSharedValue(1)
  const store = useStores()

  const animatedIconStyle = useAnimatedStyle(() => ({
    fontSize: iconSize.value,
    opacity: iconOpacity.value
  }))

  function startAnimation() {
    iconSize.value = withRepeat(
      withSequence(
        withTiming(26, { duration: 800 }),
        withTiming(10, { duration: 0 }, (finished) => {
          if (finished) {
            runOnJS(setPlayIconVisible)(true)
          }
        }),
        withTiming(20, { duration: 800 }),
        withTiming(10, { duration: 0 }, (finished) => {
          if (finished) {
            runOnJS(setPlayIconVisible)(false)
          }
        }),
      ),
      -1,
    )

    iconOpacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.4, { duration: 0 }),
        withTiming(1, { duration: 800 }),
        withTiming(0.4, { duration: 0 }),
      ),
      -1,
    )
  }

  function stopAnimation() {
    cancelAnimation(iconSize)
    cancelAnimation(iconOpacity)
  }

  useEffect(() => {
    startAnimation()
    setTimeout(() => {
      store.AppStateStore.setAnimatedHandHistoryIconShown()
    }, 5000)
    return stopAnimation
  }, [])

  return (
    <View testID={testID} style={[style, styles.Container, playIconVisible && styles.PlayIconContainer]}>
      <TouchableOpacity onPress={onPress}>
        <AnimatedIcon name={playIconVisible ? 'media-play' : 'table-hands'} style={animatedIconStyle} color={colors.palette.whiteFF} />
      </TouchableOpacity>
    </View>
  )
}
