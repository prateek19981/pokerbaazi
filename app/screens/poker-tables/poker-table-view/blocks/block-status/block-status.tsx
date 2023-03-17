import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { styles } from './block-status.styles'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { Statuses, statuses } from './block-status.assets'
import { Device, animateTiming } from '@utils'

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
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockStatus: React.FunctionComponent<BlocStatusProps> = forwardRef((props, ref) => {
  const { point, blocksNotInitialized, duration: DURATION } = props

  const imageRef = useRef(null)
  const visibility = useSharedValue(0, true)
  const rotateTranslate = useSharedValue(0, true)

  const source = statuses[Statuses.All_In]

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftActual = point.seatShiftActual
  const seatShiftTarget = point.seatShiftTarget
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )
    const opacity = visibility.value * rotateTranslate.value
    const translateX = coords.translateX * rotateTranslate.value
    const translateY = coords.translateY * rotateTranslate.value

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { rotate: `${rotateTranslate.value * 360}deg` },
      ],
    } : {
      opacity,
      translateX,
      translateY,
      // { rotate: `${rotateTranslate.value * 360}deg` },
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate = true) => {
      visibility.value = 1
      await animateTiming(rotateTranslate, 1, animate && { duration: DURATION.PLAYER_STATUS_SHOW })
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      rotateTranslate.value = 0
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      rotateTranslate.value = 0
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
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockStatuses: React.FunctionComponent<BlocStatusesProps> = forwardRef((props, ref) => {
  const { points, duration, blocksNotInitialized } = props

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
          blocksNotInitialized={blocksNotInitialized}
          ref={(ref) => { statusesRefs.current[seatIndex] = ref }}
        />
      )}
    </>
  )
})
