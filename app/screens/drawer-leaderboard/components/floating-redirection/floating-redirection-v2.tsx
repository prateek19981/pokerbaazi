import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/core'
import { CustomText, CustomTouchableOpacity, IconHeader } from '@components'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { styles } from './floating-redirection-v2.styles'
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'
import { InteractionManager, View } from 'react-native'

interface FloatingRedirectionProps {
  type: 'cash' | 'tournament'
  goBackRoute?: string
  goBackParams?: any
  isBottomTab?: boolean
}

export const FloatingRedirection = (props: FloatingRedirectionProps) => {
  const navigation = useNavigation()
  const { type, goBackRoute = null, goBackParams = {}, isBottomTab = false } = props
  const title = type === 'cash' ? 'CASH GAMES' : 'TOURNAMENTS'

  const right = useSharedValue(0)
  const width = useSharedValue(100)
  const onPress = () => {
    if (type === 'cash') {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute, goBackParams })
    } else {
      navigation.navigate('HomeTourney', { goBackRoute, goBackParams })
    }
  }

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      right.value = withRepeat(
        withDelay(2000, withRepeat(withSequence(withTiming(-90, { duration: 500 }), withDelay(1000, withTiming(0, { duration: 500 }))), 1)),
        -1,
      )

      // width.value = withRepeat(
      //   withDelay(2000, withRepeat(withSequence(withTiming(0, { duration: 500 }), withDelay(1000, withTiming(100, { duration: 500 }))), 1)),
      //   -1,
      // )
    })

    return () => cancelAnimation(right)
  }, [])

  const animatedText = useAnimatedStyle(() => {
    return {
      ...styles.TextContainer,
      right: right.value,
      // width: `${width.value}%`
    }
  })

  return (
    <CustomTouchableOpacity style={[styles.StickyFooterContainer, isBottomTab && styles.StickyFooterContainerBottom]} onPress={onPress}>
      <Animated.View style={animatedText}>
        <CustomText style={styles.StickyFooterText} numberOfLines={1}>{title}</CustomText>
      </Animated.View>
      <View style={styles.IconContainer}>
        <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
      </View>
    </CustomTouchableOpacity>
  )
}
