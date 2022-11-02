import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, TextStyle, StyleProp } from 'react-native'
import Animated, { useAnimatedStyle, useAnimatedProps, useSharedValue } from 'react-native-reanimated'
import { styles } from './block-status.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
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

export const BlocStatus: React.FunctionComponent<BlocStatusProps> = forwardRef((props, ref) => {
  const { point, duration: DURATION } = props

  const imageRef = useRef(null)
  const visibility = useSharedValue(0)

  const source = statuses[Statuses.All_In]

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )
    return {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
      ],
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate = true) => {
      await animateTiming(visibility, 1, animate && { duration: DURATION.PLAYER_HAND_STRENGTH_SHOW })
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.PLAYER_HAND_STRENGTH_SHOW })
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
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

export const BlocStatuses: React.FunctionComponent<BlocStatusesProps> = forwardRef((props, ref) => {
  const { points, duration } = props

  const statusesRefs = useRef<BlocStatusRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => statusesRefs.current[index],
    getAll: () => statusesRefs.current,
  }))

  return (
    <>
      {points.status?.map((point, seatIndex) => <BlocStatus
        key={seatIndex}
        point={point}
        seatIndex={seatIndex}
        duration={duration}
        ref={(ref) => { statusesRefs.current[seatIndex] = ref }} />)
        }
    </>
  )
})
