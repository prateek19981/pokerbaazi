import React, { useEffect, memo } from 'react'
import { useFocusEffect, useNavigation } from '@react-navigation/core'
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
  animated?: boolean
}

export const FloatingRedirection = (props: FloatingRedirectionProps) => {
  const navigation = useNavigation()
  const { type, goBackRoute = null, goBackParams = {}, isBottomTab = false, animated = false } = props
  const title = type === 'cash' ? 'CASH GAMES' : 'TOURNAMENTS'

  const right = useSharedValue(120)
  const onPress = () => {
    if (type === 'cash') {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute, goBackParams })
    } else {
      navigation.navigate('HomeTourney', { goBackRoute, goBackParams })
    }
  }

  useFocusEffect(() => {
    if (animated) {
      const first = withDelay(2000, withTiming(0))
      const second = withDelay(2000, withTiming(120))
      right.value = withRepeat(withSequence(first, second), 2)
    }

    return () => {
      animated && cancelAnimation(right)
    }
  })

  const animatedText = useAnimatedStyle(() => {
    return {
      ...styles.TextContainer,
      transform: [{ translateX: right.value }]
    }
  })

  if (animated) {
    return <CustomTouchableOpacity style={[styles.StickyFooterContainer, isBottomTab && styles.StickyFooterContainerBottom]} onPress={onPress}>
    <View style={styles.IconContainer}>
      <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.arrowBack} />
    </View>

    <Animated.View style={animatedText}>
      <CustomText style={styles.StickyFooterText} numberOfLines={1}>{title}</CustomText>
      <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
    </Animated.View>
  </CustomTouchableOpacity>
  }

  return (
    <CustomTouchableOpacity style={[styles.StickyFooterContainer, isBottomTab && styles.StickyFooterContainerBottom]} onPress={onPress}>
      <View style={styles.IconContainer}>
        <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.arrowBack} />
      </View>

      <View style={styles.TextContainer}>
        <CustomText style={styles.StickyFooterText} numberOfLines={1}>{title}</CustomText>
        <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
      </View>
    </CustomTouchableOpacity>
  )
}
