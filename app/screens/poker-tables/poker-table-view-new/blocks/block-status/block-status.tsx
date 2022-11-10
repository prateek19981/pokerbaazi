import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { Extrapolate, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { styles } from './block-status.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { Statuses, statuses } from './block-status.assets'

export interface BlocStatusRef {
  show: (animate: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

export interface BlocStatusProps {
  ref?: Ref<BlocStatusRef>
  duration: DURATION_TYPE
  point: AnimatedPoint
  seatIndex?: number
}

const INITIAL_ROTATE_DEGREE = -360
const FINAL_ROTATE_DEGREE = 0

export const BlockStatus: React.FunctionComponent<BlocStatusProps> = forwardRef((props, ref) => {
  const { point, duration: DURATION } = props

  const imageRef = useRef(null)
  const visibility = useSharedValue(0)
  const rotate = useSharedValue(-90)

  const source = statuses[Statuses.All_In]

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )
    const translateX = interpolate(rotate.value, [INITIAL_ROTATE_DEGREE, FINAL_ROTATE_DEGREE], [0, coords.translateX], Extrapolate.CLAMP)
    const translateY = interpolate(rotate.value, [INITIAL_ROTATE_DEGREE, FINAL_ROTATE_DEGREE], [0, coords.translateY], Extrapolate.CLAMP)
    return {
      opacity: visibility.value,
      transform: [
        { translateX },
        { translateY },
        { rotate: `${rotate.value}deg` },
      ],
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate = true) => {
      await Promise.all([
        animateTiming(visibility, 1, animate && { duration: DURATION.PLAYER_STATUS_SHOW }),
        animateTiming(rotate, FINAL_ROTATE_DEGREE, animate && { duration: DURATION.PLAYER_STATUS_SHOW }),
      ])
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      rotate.value = INITIAL_ROTATE_DEGREE
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      rotate.value = INITIAL_ROTATE_DEGREE
    },

  }))

  return (
    <ReanimatedFastImage
      ref={imageRef}
      resizeMode={'contain'}
      source={source}
      style={[styles.Container, containerStyle]}
    />
  )
})

export interface BlocStatusesRef {
  getByIndex: (index: number) => BlocStatusRef
  getAll: () => BlocStatusRef[]
}

export interface BlocStatusesProps {
  points: PlayerPoints
  duration: DURATION_TYPE
  ref?: Ref<BlocStatusesRef>
}

export const BlockStatuses: React.FunctionComponent<BlocStatusesProps> = forwardRef((props, ref) => {
  const { points, duration } = props

  const statusesRefs = useRef<BlocStatusRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => statusesRefs.current[index],
    getAll: () => statusesRefs.current,
  }))

  return (
    <>
      {points.status?.map((point, seatIndex) =>
        <BlockStatus
          key={seatIndex}
          point={point}
          seatIndex={seatIndex}
          duration={duration}
          ref={(ref) => { statusesRefs.current[seatIndex] = ref }}
        />
      )}
    </>
  )
})
