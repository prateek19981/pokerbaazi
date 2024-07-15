import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { Device, images } from '@utils'
import { CustomFastText, CustomImage } from '@components'

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import Reanimated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { getPointCoordinates } from '../../import/use-game-points-native'

import { styles } from './block-user-chips.style'

export interface BlockUserChipRef {
  setAmount: (amount: string) => void
}

export interface BlockUserChipProps {
  ref?: Ref<BlockUserChipRef>,
  point: AnimatedPoint,
  blocksNotInitialized: SharedValue<boolean>,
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

  return (
    <Reanimated.View style={[styles.Container, containerStyle]}>
      {
        bank.bankAmount ? (
          <View style={styles.ContentContainer}>
            <CustomImage pointerEvents={'none'} style={styles.Chip} source={chipImageSource} contentFit={'contain'} />
            <CustomFastText style={styles.Amount}>
              {bank.bankAmount}
              {bank.isBB ? <CustomFastText style={[styles.Amount, styles.AmountBB]}>BB</CustomFastText> : null}
            </CustomFastText>
          </View>
        ) : null
      }

    </Reanimated.View>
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
  blocksNotInitialized: SharedValue<boolean>,
}

export const BlockUserChips: React.FunctionComponent<BlockUserChipsProps> = forwardRef((props, ref: Ref<BlockUserChipsRef>) => {
  const { points, blocksNotInitialized } = props

  const chipsRefs = useRef<BlockUserChipRef[]>([])

  const reset = useRef(() => {
    chipsRefs.current?.forEach(chipRef => chipRef?.setAmount(''))
  }).current

  const betChips = useRef((chips = []) => {
    if (!chips?.length) return
    chips.forEach(({ seatId, amount }) => chipsRefs.current[seatId]?.setAmount(amount))
  }).current

  useImperativeHandle(ref, () => ({ betChips, collectChips: reset, reset }))

  const components = points.chips.map((point, index) => {
    return (
      <BlockUserChip
        key={`block-bet-chip-${index}`}
        point={point}
        ref={(ref) => { chipsRefs.current[index] = ref }}
        blocksNotInitialized={blocksNotInitialized}
      />
    )
  })

  return (<>{components}</>)
})
