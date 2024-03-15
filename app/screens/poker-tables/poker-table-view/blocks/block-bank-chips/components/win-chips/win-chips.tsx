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

const BankWin: React.FunctionComponent<BankWinProps> = memo((props) => {

  const { bank, chipIndex, seatId, points, winAnimate } = props

  const point = points.seats[Number(seatId)]
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const coords = getPointCoordinates(params.value, seatShiftTimeline)

  const chipStyle = useAnimatedStyle(() => {
    const translateY = interpolate(winAnimate.value, [0, (chipIndex + 1) / WIN_CHIPS_COUNT], [bank.y, coords.translateY], Extrapolation.CLAMP)
    const translateX = interpolate(winAnimate.value, [0, (chipIndex + 1) / WIN_CHIPS_COUNT], [bank.x, coords.translateX], Extrapolation.CLAMP)
    return {
      transform: [{ translateY }, { translateX }]
    }
  })

  return (
    <ReanimatedCustomImage
      style={[styles.Container, styles.Chip, chipStyle]}
      source={images[ChipType.Default]}
      resizeMode={'contain'}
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
    winAnimate.value = withTiming(1, { duration: DURATION_BLOCKS.BANK_CHIPS_WIN_DISTRIBUTE * 2.5 }, (finished) => {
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
