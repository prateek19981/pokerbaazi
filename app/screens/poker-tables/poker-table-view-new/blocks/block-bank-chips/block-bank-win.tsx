import React, { Ref, forwardRef, useImperativeHandle } from 'react'
import { SharedValue, Extrapolate, useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'
import { images } from '@utils'
import { styles } from './block-bank-chips.style'
import { StaticPoint } from '../common/common'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'

export interface BlockBankWinRef {
  timeline: SharedValue<number>
  position: SharedValue<{ x: number, y: number, reverse: boolean, active: boolean }>
}

export interface BlockBankWinProps {
  ref?: Ref<BlockBankWinRef>,
  bank: StaticPoint,
  collectProgress: SharedValue<number>,
}

export const BlockBankWin: React.FunctionComponent<BlockBankWinProps> = forwardRef((props, ref) => {
  const { bank, collectProgress } = props

  const chipImageSource = images['image_chip_default']
  const timeline = useSharedValue<number>(0)
  const position = useSharedValue({ x: 0, y: 0, reverse: false, active: false })

  const ContainerStyle = useAnimatedStyle(() => {
    if (!position.value.active) return { opacity: 0 }

    const active = interpolate(timeline.value + collectProgress.value, [0, 1], [0, 1], Extrapolate.CLAMP)
    const rotate = (1 - active) * 60
    const opacity = interpolate(active, [0, 0.001, 0.99, 1], position.value.reverse ? [0, 1, 1, 0] : [0, 0, 1, 0])
    const translateX = interpolate(active, [0, 1], position.value.reverse ? [position.value.x, bank.x] : [bank.x, position.value.x])
    const translateY = interpolate(active, [0, 1], position.value.reverse ? [position.value.y, bank.y] : [bank.y, position.value.y])

    return {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { rotate: `${rotate}deg` },
      ],
    }
  })

  useImperativeHandle(ref, () => ({ timeline, position }))

  return (
    <ReanimatedFastImage style={[styles.Container, styles.Chip, ContainerStyle]} source={chipImageSource} resizeMode={'contain'} />
  )
})
