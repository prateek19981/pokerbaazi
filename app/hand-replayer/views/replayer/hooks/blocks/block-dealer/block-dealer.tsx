import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ReanimatedCustomImage } from '../../../../../components'
import { animateTiming, images } from '../../../../../utils'
import { FloatingPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { styles } from './block-dealer.styles'

const VISIBILITY_SCALE = 0.75

export interface BlockDealerProps {
  point: FloatingPoint
  visible?: boolean
  duration: DURATION_TYPE
  style?: StyleProp<ViewStyle>
}

export interface BlockDealerRef {
  show: (animate: boolean, seatId?: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
}

export const BlockDealer = forwardRef((props: BlockDealerProps, ref: ForwardedRef<BlockDealerRef>) => {
  const { point, visible = false, duration: DURATION } = props

  const imageSource = images['image_dealer_button']
  const visibility = useSharedValue(visible ? 1 : 0, true)

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)

    return {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]) },
      ],
    }
  }, [params, visibility])

  // Externally exposed methods
  useImperativeHandle(ref, (): any => ({
    show: async (animate: boolean, seatId: number) => {
      if (seatId > -1) {
        point.seatId = seatId
      }
      await animateTiming(visibility, 1, animate && { duration: DURATION.DEALER_HIDE })
    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.DEALER_HIDE })
    },
  }))

  return <ReanimatedCustomImage style={[styles.Container, containerStyle]} source={imageSource} />
})

export interface BlockDealersRef {
  getByIndex: () => BlockDealerRef | null
}

export interface BlockDealersProps {
  ref?: Ref<BlockDealersRef>
  dealers: any
  duration: DURATION_TYPE
}

export const BlockDealers = forwardRef((props: BlockDealersProps, ref: Ref<BlockDealersRef>) => {
  const { dealers, duration } = props

  const dealerRef = useRef<BlockDealerRef>(null)

  useImperativeHandle(ref, () => ({
    getByIndex: () => dealerRef.current,
  }))

  return (
    <>
      {dealers.map((point, index) => (
        <BlockDealer ref={dealerRef} point={point} duration={duration} key={`dealer-${index}`} />
      ))}
    </>
  )
})
