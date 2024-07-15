import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ReanimatedCustomImage } from '../../../../../components'
import { animateTiming, images } from '../../../../../utils'
import { AnimatedPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { styles } from './block-status.styles'

export interface BlocStatusRef {
  show: (animate: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
  visible: boolean
}

export interface BlocStatusProps {
  ref?: Ref<BlocStatusRef>
  duration: DURATION_TYPE
  point: AnimatedPoint
  seatIndex?: number
}

export const BlockStatus: React.FunctionComponent<BlocStatusProps> = forwardRef((props, ref) => {
  const { point, duration: DURATION } = props

  const imageRef = useRef(null)
  const visibility = useSharedValue(0, true)
  const rotateTranslate = useSharedValue(0, true)

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)
    const opacity = visibility.value * rotateTranslate.value
    const translateX = coords.translateX * rotateTranslate.value
    const translateY = coords.translateY * rotateTranslate.value

    return {
      opacity,
      transform: [{ translateX }, { translateY }],
    }
  }, [params, visibility, rotateTranslate])

  useImperativeHandle(ref, () => ({
    show: async (animate) => {
      visibility.value = 1
      await animateTiming(rotateTranslate, 1, animate && { duration: DURATION.PLAYER_STATUS_SHOW })
    },

    hide: async (animate) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      rotateTranslate.value = 0
    },

    reset: async (animate) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      rotateTranslate.value = 0
    },

    get visible() {
      return visibility.value === 1
    },
  }))

  return (
    <ReanimatedCustomImage
      ref={imageRef}
      resizeMode={'contain'}
      source={images['image_status_all_in']}
      style={[styles.Container, containerStyle]}
    />
  )
})

export interface BlocStatusesRef {
  getByIndex: (index: number) => BlocStatusRef
  getAll: () => BlocStatusRef[]
}

export interface BlocStatusesProps {
  status: any
  duration: DURATION_TYPE
  ref?: Ref<BlocStatusesRef>
}

export const BlockStatuses: React.FunctionComponent<BlocStatusesProps> = forwardRef((props, ref) => {
  const { status, duration } = props

  const statusesRefs = useRef<BlocStatusRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => statusesRefs.current[index],
    getAll: () => statusesRefs.current,
  }))

  return (
    <>
      {status?.map((point, seatIndex) => (
        <BlockStatus
          key={seatIndex}
          point={point}
          seatIndex={seatIndex}
          duration={duration}
          ref={(ref: any) => {
            statusesRefs.current[seatIndex] = ref
          }}
        />
      ))}
    </>
  )
})
