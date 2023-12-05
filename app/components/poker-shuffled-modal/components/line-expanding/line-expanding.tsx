import { View, ViewStyle } from 'react-native'
import React, { useEffect } from 'react'
import { WIDTH, styles } from './line-expanding.styles'
import { CARD_SUIT, DOUBLE_CARD_SUIT } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomImage } from '@components'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'

const imageSource = {
  [CARD_SUIT.DIAMOND_CHALK]: images.club_horizontal_chalk,
  [CARD_SUIT.DIAMOND]: images.diamond_horizontal_orange,
  [CARD_SUIT.HEART]: images.heart_horizontal_orange,
  [CARD_SUIT.CLUB]: images.club_horizontal_orange,
  [CARD_SUIT.SPADE]: images.spade_horizontal_orange,
  [DOUBLE_CARD_SUIT.DIAMOND_AND_SPADE]: images.diamond_and_spade,
  [DOUBLE_CARD_SUIT.CLUB_AND_HEART]: images.club_and_heart,
}

export const LineExpanding = (props: LineExpandingProps): JSX.Element => {
  const { delay = 0, suit = CARD_SUIT.DIAMOND, duration = 1000, containerStyle = {}, doubleSuits = false } = props

  const widthSharedValue = useSharedValue(0)

  const lineWidth = useDerivedValue(() => {
    return interpolate(widthSharedValue.value, [0, 1], [0, WIDTH - 62])
  })
  const lineOpacity = useDerivedValue(() => { //
    return interpolate(widthSharedValue.value, [0, 0.2, 1], [0, 1, 1])
  })

  const scaleWidthLineAnimationStyle = useAnimatedStyle(() => ({ width: lineWidth.value, opacity: lineOpacity.value }))

  useEffect(() => {
    widthSharedValue.value = withDelay(
      delay,
      withTiming(1, {
        duration,
        easing: Easing.linear,
      }),
    )
  }, [])

  return (
    <View style={containerStyle}>
      <Animated.View style={[styles.LineContainer, scaleWidthLineAnimationStyle]}>
        {doubleSuits ? (
          <>
            <CustomImage source={imageSource[DOUBLE_CARD_SUIT.CLUB_AND_HEART]} style={styles.DoubleSuitStyle} />
            <View style={styles.Line} />
            <CustomImage source={imageSource[DOUBLE_CARD_SUIT.DIAMOND_AND_SPADE]} style={styles.DoubleSuitStyle} />
          </>
        ) : (
          <>
            <CustomImage source={imageSource[suit]} style={styles.SuitInvertedStyle} />
            <View style={suit === CARD_SUIT.DIAMOND_CHALK ? styles.LineChalk : styles.Line} />
            <CustomImage source={imageSource[suit]} style={styles.SuitStyle} />
          </>
        )}
      </Animated.View>
    </View>
  )
}

interface LineExpandingProps {
  duration?: number
  delay?: number
  suit?: CARD_SUIT
  containerStyle?: ViewStyle
  doubleSuits?: boolean
}
