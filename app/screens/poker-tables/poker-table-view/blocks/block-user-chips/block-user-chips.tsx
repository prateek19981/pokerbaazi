import { CustomFastText, CustomImage } from '@components'

import { Device, images } from '@utils'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'

import { styles } from './block-user-chips.style'
import { ReturnChips, ReturnChipsRef } from './components'

export interface BlockUserChipRef {
  setAmount: (amount: string) => void
}

export interface BlockUserChipProps {
  ref?: Ref<BlockUserChipRef>
  point: AnimatedPoint
  blocksNotInitialized: SharedValue<boolean>
}

const chipImageSource = images.image_chip_default
const InitialBankData = {
  bankAmount: '',
  isBB: false
}

export const BlockUserChip = forwardRef((props: BlockUserChipProps, ref: Ref<BlockUserChipRef>) => {
  const { point, blocksNotInitialized } = props

  const [bank, setBank] = useState(InitialBankData)
  const bankRef = useRef(InitialBankData)

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const translateX = coords.translateX
    const translateY = coords.translateY

    return Device.isIOS || blocksNotInitialized.value
      ? {
        transform: [{ translateX }, { translateY }]
      }
      : {
        translateX,
        translateY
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
      {bank.bankAmount
        ? (
          <View style={styles.ContentContainer}>
            <CustomImage pointerEvents={'none'} style={styles.Chip} source={chipImageSource} contentFit={'contain'} />
            <CustomFastText style={styles.Amount}>
              {bank.bankAmount}
              {bank.isBB ? <CustomFastText style={[styles.Amount, styles.AmountBB]}>BB</CustomFastText> : null}
            </CustomFastText>
          </View>
        )
        : null}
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
  returnChips: (returnChipsSeatId: number, animate?: boolean) => void
}

export interface BlockUserChipsProps {
  ref?: Ref<BlockUserChipsRef>
  points: PlayerPoints
  blocksNotInitialized: SharedValue<boolean>
}

export const BlockUserChips = forwardRef((props: BlockUserChipsProps, ref: Ref<BlockUserChipsRef>) => {
  const { points, blocksNotInitialized } = props

  const chipsRefs = useRef<Array<BlockUserChipRef | null>>([])
  const returnChipsRef = useRef<ReturnChipsRef>(null)

  const resetChips = useRef(() => {
    chipsRefs.current?.forEach((chipRef) => chipRef?.setAmount(''))
  }).current

  const resetReturnChips = useRef(() => {
    returnChipsRef.current?.reset()
  }).current

  const betChips = useRef((chips: Seat[] = []) => {
    if (!chips?.length) return
    chips.forEach(({ seatId, amount }) => chipsRefs.current[seatId]?.setAmount(amount))
  }).current

  const returnChips = useRef((returnChipsSeatId: number, animate = true) => {
    if (animate && returnChipsSeatId >= 0) {
      returnChipsRef.current?.returnChips(returnChipsSeatId)
    }
  }).current

  const reset = useRef(() => {
    resetChips()
    resetReturnChips()
  }).current

  useImperativeHandle(ref, () => ({ betChips, collectChips: resetChips, reset, returnChips }))

  const components = points.chips.map((point, index) => (
    <BlockUserChip
      key={`block-bet-chip-${index}`}
      point={point}
      ref={(blockUserChipRef) => {
        chipsRefs.current[index] = blockUserChipRef
      }}
      blocksNotInitialized={blocksNotInitialized}
    />
  ))

  return (
    <>
      {components}
      <ReturnChips ref={returnChipsRef} points={points} />
    </>
  )
})
