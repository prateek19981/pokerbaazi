import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { styles } from './block-user-chips.style'
import Animated, { AnimateStyle, useAnimatedStyle } from 'react-native-reanimated'
import { Device, images } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomFastText, CustomImage } from '@components'

export interface BlockUserChipRef {
  setAmount: (amount: string) => void
}

export interface BlockUserChipProps {
  ref?: Ref<BlockUserChipRef>,
  point: AnimatedPoint,
  style?: StyleProp<AnimateStyle<StyleProp<ViewStyle>>>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const chipImageSource = images['image_chip_default']
const InitialBankData = {
  bankAmount: '',
  isBB: false
}

export const BlockUserChip: React.FunctionComponent<BlockUserChipProps> = forwardRef((props, ref: Ref<BlockUserChipRef>) => {
  const { point, blocksNotInitialized } = props

  const [bank, setBank] = useState(InitialBankData)
  const bankRef = useRef(InitialBankData)

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const translateX = coords.translateX
    const translateY = coords.translateY

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX },
        { translateY },
      ],
    } : {
      translateX,
      translateY,
    }
  })

  const setAmount = useRef((amount: string) => {
    const isBB = String(amount).includes('BB')
    const bankAmount = String(amount).replace('BB', '')
    if (bankRef.current.bankAmount !== bankAmount || bankRef.current.isBB !== isBB) {
      setBank({ bankAmount, isBB })
      bankRef.current = { bankAmount, isBB }
    }
  }).current

  useImperativeHandle(ref, () => ({ setAmount }))

  if (!bank.bankAmount) {
    return null
  }

  return (
    <Animated.View style={[styles.Container, containerStyle]}>
      <CustomImage pointerEvents={'none'} style={styles.Chip} source={chipImageSource} />
      <CustomFastText style={styles.Amount}>
        {bank.bankAmount}
        {bank.isBB ? <CustomFastText style={[styles.Amount, styles.AmountBB]}>BB</CustomFastText> : null}
      </CustomFastText>
    </Animated.View>
  )
})

interface Seat {
  seatId: number
  amount: string
}

export interface BlockUserChipsRef {
  betChips: (seats: Seat[]) => void
  collectChips: () => void
  reset: () => void
}

export interface BlockUserChipsProps {
  ref?: Ref<BlockUserChipsRef>
  points: PlayerPoints,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockUserChips: React.FunctionComponent<BlockUserChipsProps> = forwardRef((props, ref: Ref<BlockUserChipsRef>) => {
  const { points, blocksNotInitialized } = props

  const chipsRefs = useRef<BlockUserChipRef[]>([])

  const reset = useRef(() => {
    chipsRefs.current?.forEach(chipRef => {
      chipRef?.setAmount('')
    })
  }).current

  const betChips = useRef((chips = []) => {
    if (!chips?.length) return
    chips.forEach(({ seatId, amount }) => {
      const chipRef = chipsRefs.current[seatId]
      chipRef?.setAmount(amount)
    })
  }).current

  useImperativeHandle(ref, () => ({ betChips, collectChips: reset, reset }))

  const components = points.chips.map((point, index) => {
    const key = `block-bet-chip-${index}`

    return (
      <BlockUserChip
        key={key}
        point={point}
        ref={(ref) => { chipsRefs.current[index] = ref }}
        blocksNotInitialized={blocksNotInitialized}
      />
    )
  })

  return (<>{components}</>)
})
