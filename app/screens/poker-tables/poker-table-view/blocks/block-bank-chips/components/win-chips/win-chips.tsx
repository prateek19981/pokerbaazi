import { animateTiming } from '@baazi-games/rn-utils-reanimated'
import { ReanimatedCustomImage } from '@components'
import { images } from '@utils'
import React, { forwardRef, Fragment, JSX, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import {
  cancelAnimation,
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated'
import { PlayerPoints, StaticPoint } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { ChipType } from '../../block-bank-chips.props'
import { styles } from '../../block-bank-chips.style'
import { SHIFT_VERTICAL } from '../pot-chips/pot-chips'

const DEFAULT_WIN_CHIPS_COUNT = 4
const DEFAULT_CHIP_COLLECT_COUNT = 1
const NEXT_CHIPS_MOVE_OFFSET = 0.2
const DEFAULT_SINGLE_CHIP_MOVE_DURATION = DURATION_BLOCKS.BANK_CHIPS_WIN_DISTRIBUTE

interface IGetWinChipsConfig {
  winChipsCount: number
  singleChipMoveDuration: number
  chipStartOffset: number
  totalWinChipsDuration: number
  isReverse: boolean
}

export enum WIN_CHIPS_ANIMATION_TYPE {
  WIN = 'WIN',
  CHIP_COLLECT = 'CHIP_COLLECT'
}

const WIN_CHIPS_ANIMATION_CONFIG: { [key: string]: IGetWinChipsConfig } = {
  WIN: {
    winChipsCount: DEFAULT_WIN_CHIPS_COUNT,
    singleChipMoveDuration: DEFAULT_SINGLE_CHIP_MOVE_DURATION,
    chipStartOffset: DEFAULT_SINGLE_CHIP_MOVE_DURATION * NEXT_CHIPS_MOVE_OFFSET,
    totalWinChipsDuration: DEFAULT_SINGLE_CHIP_MOVE_DURATION * (1 + (DEFAULT_WIN_CHIPS_COUNT - 1) * NEXT_CHIPS_MOVE_OFFSET),
    isReverse: false
  },
  CHIP_COLLECT: {
    winChipsCount: DEFAULT_CHIP_COLLECT_COUNT,
    singleChipMoveDuration: DEFAULT_SINGLE_CHIP_MOVE_DURATION,
    chipStartOffset: DEFAULT_SINGLE_CHIP_MOVE_DURATION * NEXT_CHIPS_MOVE_OFFSET,
    totalWinChipsDuration: DEFAULT_SINGLE_CHIP_MOVE_DURATION * (1 + (DEFAULT_CHIP_COLLECT_COUNT - 1) * NEXT_CHIPS_MOVE_OFFSET),
    isReverse: true
  }
}

export interface WinChipsRef {
  winChips: (seats: number[], animationType: WIN_CHIPS_ANIMATION_TYPE, splashWinnerSeatIds: number[]) => Promise<void>
  reset: () => void
}

interface WinChipsProps {
  ref?: Ref<WinChipsRef>
  points: PlayerPoints
  bank: StaticPoint
}

interface BankWinProps {
  points: PlayerPoints
  chipIndex: number
  seatId: number
  winAnimate: SharedValue<number>
  bank: StaticPoint
  winChipsConfig: IGetWinChipsConfig
  chipType: ChipType
}

const BankWin: React.FunctionComponent<BankWinProps> = memo((props) => {
  const { bank, chipIndex, seatId, points, winAnimate, winChipsConfig, chipType } = props

  const point = winChipsConfig.isReverse ? points.chips[Number(seatId)] : points.seats[Number(seatId)]
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const coords = getPointCoordinates(params.value, seatShiftTimeline)

  const chipStyle = useAnimatedStyle(() => {
    const inputRange = [chipIndex * winChipsConfig.chipStartOffset, chipIndex * winChipsConfig.chipStartOffset + winChipsConfig.singleChipMoveDuration]
    const translateY = interpolate(winAnimate.value, inputRange, [bank.y + SHIFT_VERTICAL, coords.translateY], Extrapolation.CLAMP)
    const translateX = interpolate(winAnimate.value, inputRange, [bank.x, coords.translateX], Extrapolation.CLAMP)
    return {
      transform: [{ translateY }, { translateX }]
    }
  })

  return <ReanimatedCustomImage style={[styles.WinChip, chipStyle]} source={chipType ? images[chipType] : images[ChipType.Default]} contentFit={'contain'} />
})

const WinChipsComponent = forwardRef((props: WinChipsProps, ref: Ref<WinChipsRef>): JSX.Element[] | null => {
  const { bank, points } = props

  const [seatIds, setSeatIds] = useState<number[]>([])
  const [splashSeatIds, setSplashSeatIds] = useState<number[]>([])
  const [winChipsConfig, setWinChipsConfig] = useState<IGetWinChipsConfig>(WIN_CHIPS_ANIMATION_CONFIG[WIN_CHIPS_ANIMATION_TYPE.WIN])
  const winAnimate = useSharedValue(winChipsConfig.isReverse ? winChipsConfig.totalWinChipsDuration : 0, true)

  const winChips = useRef(async (seats: number[], animationType: WIN_CHIPS_ANIMATION_TYPE, splashWinnerSeatIds: number[]) => {
    const localWinChipsConfig = WIN_CHIPS_ANIMATION_CONFIG[animationType] || WIN_CHIPS_ANIMATION_CONFIG[WIN_CHIPS_ANIMATION_TYPE.WIN]
    setWinChipsConfig(localWinChipsConfig)
    winAnimate.value = localWinChipsConfig.isReverse ? winChipsConfig.totalWinChipsDuration : 0
    setSeatIds(seats)
    setSplashSeatIds(splashWinnerSeatIds)
    const finished = await animateTiming(winAnimate, localWinChipsConfig.isReverse ? 0 : winChipsConfig.totalWinChipsDuration, {
      duration: winChipsConfig.totalWinChipsDuration
    })
    if (finished) {
      setSeatIds([])
      setSplashSeatIds([])
    }
  }).current

  const reset = useRef(() => {
    cancelAnimation(winAnimate)
    setSeatIds([])
    setSplashSeatIds([])
  }).current

  useImperativeHandle(ref, () => ({ winChips, reset }))

  if (!seatIds?.length) {
    return null
  }

  return seatIds.map((seatId) => (
    <Fragment key={`winner-${seatId}`}>
      {Array(winChipsConfig.winChipsCount)
        .fill(0)
        .map((_, chipIndex) => (
          <BankWin
            bank={bank}
            key={`win-chip-seat-id-${seatId}-chipId-${chipIndex}`}
            seatId={seatId}
            points={points}
            winAnimate={winAnimate}
            chipIndex={chipIndex}
            winChipsConfig={winChipsConfig}
            chipType={splashSeatIds?.includes(seatId) ? ChipType.Golden : ChipType.Default}
          />
        ))}
    </Fragment>
  ))
})

export const WinChips = memo(WinChipsComponent)
