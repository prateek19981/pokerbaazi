import { ReanimatedCustomImage } from '@components'
import { useStores } from '@models'
import { images } from '@utils'
import React, { FC, forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import {
  cancelAnimation,
  Extrapolation,
  interpolate,
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'
import { PlayerPoints } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { ChipType } from '../../../block-bank-chips'
import { styles } from './return-chips.style'

export interface ReturnChipsRef {
  returnChips: (seatId: number) => void
  reset: () => void
}

interface ReturnChipsProps {
  ref: Ref<ReturnChipsRef>
  points: PlayerPoints
}

interface ReturnChipProps {
  points: PlayerPoints
  returnChipsSeatId: number
  returnAnimate: SharedValue<number>
}

const ReturnChip: FC<ReturnChipProps> = memo((props) => {
  const { returnChipsSeatId, points, returnAnimate } = props

  const betPoint = points.chips[Number(returnChipsSeatId)]
  const betPointCoords = getPointCoordinates(betPoint.params.value, betPoint.seatShiftTimeline)

  const userPoint = points.seats[Number(returnChipsSeatId)]
  const userPointCoords = getPointCoordinates(userPoint.params.value, userPoint.seatShiftTimeline)

  const chipStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      returnAnimate.value,
      [0, 1],
      [betPointCoords.translateY, userPointCoords.translateY],
      Extrapolation.CLAMP
    )
    const translateX = interpolate(
      returnAnimate.value,
      [0, 1],
      [betPointCoords.translateX, userPointCoords.translateX],
      Extrapolation.CLAMP
    )
    const opacity = interpolate(
      returnAnimate.value,
      [0, 0.95, 1],
      [1, 1, 0],
      Extrapolation.CLAMP
    )
    return {
      opacity,
      transform: [{ translateY }, { translateX }]
    }
  })

  return <ReanimatedCustomImage style={[styles.ReturnChip, chipStyle]} source={images[ChipType.Default]} contentFit={'contain'} />
})

const ReturnChipsComponent = forwardRef((props: ReturnChipsProps, ref: Ref<ReturnChipsRef>) => {
  const { points } = props
  const store = useStores()

  const [returnChipsSeatId, setReturnChipsSeatId] = useState<number>(-1)
  const returnAnimate = useSharedValue<number>(0, true)

  const returnChipsDuration: number = useMemo((): number => store.AppStaticConfigStore.returnChipsAnimationDuration ||  DURATION_BLOCKS.USER_CHIPS_RETURN, [])

  const returnChips = useRef((seatId: number) => {
    returnAnimate.value = 0
    setReturnChipsSeatId(seatId)
    returnAnimate.value = withTiming(1, { duration: returnChipsDuration }, (finished) => {
      if (finished) {
        runOnJS(setReturnChipsSeatId)(-1)
      }
    })
  }).current

  const reset = useRef(() => {
    cancelAnimation(returnAnimate)
    setReturnChipsSeatId(-1)
  }).current

  useImperativeHandle(ref, () => ({ returnChips, reset }))

  if (returnChipsSeatId >= 0) {
    return <ReturnChip returnChipsSeatId={returnChipsSeatId} points={points} returnAnimate={returnAnimate} />
  }

  return null
})

export const ReturnChips = memo(ReturnChipsComponent)
