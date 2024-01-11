import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming, Device, images } from '@utils'
import { styles } from './block-dealer.styles'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { StyleProp, ViewStyle } from 'react-native'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { ReanimatedCustomImage } from '@components'

const VISIBILITY_SCALE = 0.75

export interface BlockDealerProps {
  point: FloatingPoint
  visible?: boolean
  duration: DURATION_TYPE
  style?: StyleProp<ViewStyle>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockDealerRef {
  show: (animate: boolean, seatId?: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
}

export const BlockDealer = forwardRef((props: BlockDealerProps, ref: ForwardedRef<BlockDealerRef>) => {
  const { point, visible = false, duration: DURATION, blocksNotInitialized } = props

  const imageSource = images['image_dealer_button']
  const visibility = useSharedValue(visible ? 1 : 0, true)

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftTimeline).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]) },
      ],
    } : {
      opacity: visibility.value,
      translateX: coords.translateX,
      translateY: coords.translateY,
      scaleX: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]),
      scaleY: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]),
    }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, seatId?: number) => {
      if (seatId > -1) { point.seatId = seatId }
      await animateTiming(visibility, 1, animate && { duration: DURATION.DEALER_HIDE })
    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.DEALER_HIDE })
    },

  }))

  return <ReanimatedCustomImage style={[styles.Container, containerStyle]} source={imageSource} />
})

export interface BlockDealersRef {
  getByIndex: () => BlockDealerRef
}

export interface BlockDealersProps {
  ref?: Ref<BlockDealersRef>
  points: PlayerPoints
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockDealers = forwardRef((props: BlockDealersProps, ref: Ref<BlockDealersRef>) => {
  const { points, duration, blocksNotInitialized } = props

  const dealerRef = useRef<BlockDealerRef>()

  useImperativeHandle(ref, () => ({
    getByIndex: () => dealerRef.current,
  }))

  return (
    <>
      {points.dealers.map((point, index) => (
        <BlockDealer ref={dealerRef} point={point} duration={duration} key={`dealer-${index}`} blocksNotInitialized={blocksNotInitialized} />
      ))}
    </>
  )
})
