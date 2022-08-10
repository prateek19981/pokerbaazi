import React, { Ref, forwardRef, useImperativeHandle, useRef } from 'react'
import { ViewStyle, StyleProp, TextInput } from 'react-native'
import Animated, { SharedValue, AnimateStyle, Extrapolate, useAnimatedStyle, useAnimatedProps, useSharedValue, interpolate } from 'react-native-reanimated'
import { images } from '@utils'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { styles, BET_CHIP_WIDTH, BET_CHIP_AMOUNT_WIDTH } from './block-user-chip.style'
import { AnimatedPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'

export interface BlockUserChipRef {
  betProgress: SharedValue<number>,
  getAmount: () => number
  setAmount: (amount: number) => void
}

export interface BlockUserChipProps {
  ref?: Ref<BlockUserChipRef>,
  point: AnimatedPoint,
  collectProgress: SharedValue<number>,
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockUserChip: React.FunctionComponent<BlockUserChipProps> = forwardRef((props, ref) => {
  const { style, collectProgress, point } = props

  const chipImageSource = images['image_chip_default']

  const amountValue = useSharedValue<number>(null)
  const betProgress = useSharedValue<number>(0) // 0-1 -BET, 1-2 BUMP

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    const opacity = interpolate(betProgress.value, [0, 1], [0, 1], Extrapolate.CLAMP)
    const scale = interpolate(betProgress.value, [1, 1.5, 2], [1, 1.20, 1], Extrapolate.CLAMP)
    const offset = collectProgress.value * (BET_CHIP_AMOUNT_WIDTH / 2)
    const translateX = coords.translateX
    const translateY = coords.translateY

    return {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { translateX: offset },
        { scale },
      ],
    }
  })

  const amountStyle = useAnimatedStyle(() => {
    const opacity = interpolate(betProgress.value, [0, 1], [0, 1], Extrapolate.CLAMP)
    const scale = interpolate(betProgress.value, [0, 1], [0.8, 1], Extrapolate.CLAMP)
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_WIDTH, 0], Extrapolate.CLAMP)
    const offset = collectProgress.value * (-1 * BET_CHIP_WIDTH)

    return {
      opacity,
      transform: [
        { translateX },
        { translateX: offset },
        { scale }
      ]
    }
  })

  const chipStyle = useAnimatedStyle(() => {
    const rotate = interpolate(betProgress.value - collectProgress.value, [0, 1], [180, 0], Extrapolate.CLAMP)
    const translateX = interpolate(betProgress.value, [0, 1], [BET_CHIP_AMOUNT_WIDTH, 0], Extrapolate.CLAMP)

    return {
      opacity: betProgress.value,
      transform: [
        { translateX },
        { rotate: `${rotate}deg` },
      ],
    }
  })

  const amountProps = useAnimatedProps(() => {
    return {
      text: `${amountValue.value}`
    } as any
  }, [])

  useImperativeHandle(ref, () => ({
    betProgress,

    getAmount: () => amountValue.value,

    setAmount: (amount: number) => {
      if (amountValue.value !== amount) {
        amountValue.value = amount
      }
    },

  }))

  return (
    <Animated.View style={[styles.Container, containerStyle, style]}>
      <ReanimatedFastImage style={[styles.Chip, chipStyle]} source={chipImageSource} />
      <AnimatedTextInput animatedProps={amountProps} style={[styles.Amount, amountStyle]} editable={false} underlineColorAndroid={null}/>
    </Animated.View>
  )
})
