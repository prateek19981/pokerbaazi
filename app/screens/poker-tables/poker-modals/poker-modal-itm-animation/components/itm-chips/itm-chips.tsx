import { PokerTableType } from '@models'
import React, { FC, Fragment, memo } from 'react'
import { Extrapolation, interpolate, SharedValue, useAnimatedStyle, useDerivedValue } from 'react-native-reanimated'
import { styles } from './itm-chips.styles'
import { ReanimatedCustomImage } from '@components'
import { getImage } from '@assets'
import {
  ITM_CHIP_VERTICAL_OFFSET,
  ITM_CHIPS_ANIMATION_CONFIG,
  ITM_CHIPS_DURATION,
  ITM_DEFAULT_WIN_CHIPS_COUNT,
  ITMInputRange
} from '../../poker-modal-itm-animation.props'
import { PlayerPoints } from '../../../../poker-table-view/import/use-game-points'
import { getPointCoordinates } from '../../../../poker-table-view/import/use-game-points-native'

const getScaleRange = (chipIndex: number): { input: number[]; output: number[] } => {
  'worklet'

  const start = chipIndex * ITM_CHIPS_ANIMATION_CONFIG.chipStartOffset
  const end = chipIndex * ITM_CHIPS_ANIMATION_CONFIG.chipStartOffset + ITM_CHIPS_ANIMATION_CONFIG.singleChipMoveDuration
  const diff = end - start

  return {
    input: [start, start + diff * 0.25, start + diff * 0.5, start + diff * 0.65, end],
    output: [0.3, 1, 1, 1, 0.3]
  }
}

const getOpacityRange = (chipIndex: number): { input: number[]; output: number[] } => {
  'worklet'

  const start = chipIndex * ITM_CHIPS_ANIMATION_CONFIG.chipStartOffset
  const end = chipIndex * ITM_CHIPS_ANIMATION_CONFIG.chipStartOffset + ITM_CHIPS_ANIMATION_CONFIG.singleChipMoveDuration
  const diff = end - start

  return {
    input: [start, start + diff * 0.1, start + diff * 0.9, end],
    output: [0, 1, 1, 0]
  }
}

interface ChipProps {
  points: PlayerPoints
  itmChipsAnimate: SharedValue<number>
  chipIndex: number
  seatId: number
}

const Chip: FC<ChipProps> = (props) => {
  const { chipIndex, seatId, points, itmChipsAnimate } = props

  const point = points.seats[Number(seatId)]
  const chipPoint = points.bank
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const coords = getPointCoordinates(params.value, seatShiftTimeline)

  const chipStyle = useAnimatedStyle(() => {
    const inputRange = [
      chipIndex * ITM_CHIPS_ANIMATION_CONFIG.chipStartOffset,
      chipIndex * ITM_CHIPS_ANIMATION_CONFIG.chipStartOffset + ITM_CHIPS_ANIMATION_CONFIG.singleChipMoveDuration
    ]
    const translateY = interpolate(
      itmChipsAnimate.value,
      inputRange,
      [chipPoint.y + ITM_CHIP_VERTICAL_OFFSET, coords.translateY],
      Extrapolation.CLAMP
    )
    const translateX = interpolate(itmChipsAnimate.value, inputRange, [chipPoint.x, coords.translateX], Extrapolation.CLAMP)

    const scaleRange = getScaleRange(chipIndex)
    const scale = interpolate(itmChipsAnimate.value, scaleRange.input, scaleRange.output, Extrapolation.CLAMP)

    const opacityRange = getOpacityRange(chipIndex)
    const opacity = interpolate(itmChipsAnimate.value, opacityRange.input, opacityRange.output, Extrapolation.CLAMP)

    return {
      opacity,
      transform: [
        { translateY },
        { translateX },
        { scale }
      ]
    }
  })

  return <ReanimatedCustomImage style={[styles.Chip, chipStyle]} source={getImage('itm_animation_coin')} contentFit={'contain'} />
}

interface IITMChipsProps {
  points: PlayerPoints
  table: PokerTableType
  animVal: SharedValue<number>
}

const ITM_CHIPS = Array(ITM_DEFAULT_WIN_CHIPS_COUNT).fill(0)

export const ITMChips = memo((props: IITMChipsProps) => {
  const { points, table, animVal } = props
  const activeSeats: number[] = table?.c?.gameState?.userSeats?.map?.((seat) => seat.seatId) ?? []

  const itmChipsAnimate = useDerivedValue(() =>
    interpolate(animVal.value, ITMInputRange, [0, 0, 0, 0, ITM_CHIPS_DURATION, ITM_CHIPS_DURATION], Extrapolation.CLAMP)
  )

  if (!activeSeats?.length) {
    return null
  }

  return (
    <>
      {activeSeats.map((seatId) => (
        <Fragment key={`winner-${seatId}`}>
          {ITM_CHIPS.map((_, chipIndex) => (
            <Chip
              key={`itm-chip-seat-id-${seatId}-chipId-${chipIndex}`}
              seatId={seatId}
              points={points}
              itmChipsAnimate={itmChipsAnimate}
              chipIndex={chipIndex}
            />
          ))}
        </Fragment>
      ))}
    </>
  )
})
