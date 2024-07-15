import React, { forwardRef, Fragment, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, {
  cancelAnimation,
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { PlayerPoints, StaticPoint } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { ReanimatedCustomImage } from '@components'
import { styles } from '../../block-bank-chips.style'
import { images } from '@utils'
import { ChipType } from '../../block-bank-chips.props'
import { SHIFT_VERTICAL } from '../pot-chips/pot-chips'

export interface WinChipsRef {
  winChips: (seats: number[]) => void
  reset: () => void
}

interface WinChipsProps {
  ref: Ref<WinChipsRef>
  points: PlayerPoints
  bank: StaticPoint
}

interface BankWinProps {
  points: PlayerPoints
  chipIndex: number
  seatId: number
  winAnimate: Reanimated.SharedValue<number>
  bank: StaticPoint
}

const WIN_CHIPS_COUNT = 4
const NEXT_CHIPS_MOVE_OFFSET = 0.2
const SINGLE_CHIP_MOVE_DURATION = DURATION_BLOCKS.BANK_CHIPS_WIN_DISTRIBUTE
const CHIP_START_OFFSET = SINGLE_CHIP_MOVE_DURATION * NEXT_CHIPS_MOVE_OFFSET
const WIN_DURATION = SINGLE_CHIP_MOVE_DURATION * (1 + ((WIN_CHIPS_COUNT - 1) * NEXT_CHIPS_MOVE_OFFSET))

const BankWin: React.FunctionComponent<BankWinProps> = memo((props) => {

  const { bank, chipIndex, seatId, points, winAnimate } = props

  const point = points.seats[Number(seatId)]
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const coords = getPointCoordinates(params.value, seatShiftTimeline)

  const chipStyle = useAnimatedStyle(() => {
    const inputRange = [chipIndex * CHIP_START_OFFSET, (chipIndex * CHIP_START_OFFSET) + SINGLE_CHIP_MOVE_DURATION]
    const translateY = interpolate(winAnimate.value, inputRange, [bank.y + SHIFT_VERTICAL, coords.translateY], Extrapolation.CLAMP)
    const translateX = interpolate(winAnimate.value, inputRange, [bank.x, coords.translateX], Extrapolation.CLAMP)
    return {
      transform: [{ translateY }, { translateX }]
    }
  })

  return (
    <ReanimatedCustomImage
      style={[styles.WinChip, chipStyle]}
      source={images[ChipType.Default]}
      contentFit={'contain'}
    />
  )
})

const WinChipsComponent = forwardRef((props: WinChipsProps, ref: Ref<WinChipsRef>) => {

  const { bank, points } = props

  const [seatIds, setSeatIds] = useState<number[]>([])
  const winAnimate = useSharedValue(0, true)

  const winChips = useRef((seats: number[]) => {
    winAnimate.value = 0
    setSeatIds(seats)
    winAnimate.value = withTiming(WIN_DURATION, { duration: WIN_DURATION }, (finished) => {
      if (finished) { runOnJS(setSeatIds)([]) }
    })
  }).current

  const reset = useRef(() => {
    cancelAnimation(winAnimate)
    setSeatIds([])
  }).current

  useImperativeHandle(ref, () => ({ winChips, reset }))

  if (!seatIds.length) { return null }

  return (
    seatIds.map(seatId => {
      return (
        <Fragment key={`winner-${seatId}`}>
          {Array(WIN_CHIPS_COUNT).fill(0).map((_, chipIndex) =>
            <BankWin bank={bank} key={`win-chip-seat-id-${seatId}-chipId-${chipIndex}`} seatId={seatId} points={points} winAnimate={winAnimate} chipIndex={chipIndex} />
          )}
        </Fragment>
      )
    })
  )
})

export const WinChips = memo(WinChipsComponent)
