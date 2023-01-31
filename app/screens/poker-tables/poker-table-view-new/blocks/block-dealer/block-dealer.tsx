import React, { Ref, forwardRef, useRef, useImperativeHandle, ForwardedRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { Device, images } from '@utils'
import { styles } from './block-dealer.styles'
import { PlayerPoints, FloatingPoint } from '../../import/use-game-points'
import { animateTiming } from '../common/common'
import { StyleProp, ViewStyle } from 'react-native'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'

const VISIBILITY_SCALE = 0.75

export interface BlockDealerProps {
  point: FloatingPoint
  visible?: boolean
  duration: DURATION_TYPE
  style?: StyleProp<ViewStyle>
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockDealerRef {
  show: (animate: boolean, seatId?: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
}

export const BlockDealer = forwardRef((props: BlockDealerProps, ref: ForwardedRef<BlockDealerRef>) => {
  const { point, visible = false, duration: DURATION, table, blocksNotInitialized } = props

  const imageSource = images['image_dealer_button']
  const visibility = useSharedValue(visible ? 1 : 0, true)
  const scaling = useSharedValue(1)

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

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

  const scaleUpStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]) },
        { scale: scaling.value },
      ],
    } : {
      opacity: visibility.value,
      translateX: coords.translateX,
      translateY: coords.translateY,
      scaleX: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]),
      scaleY: interpolate(visibility.value, [0, 1], [VISIBILITY_SCALE, 1]),
      transform: [{ scale: scaling.value }],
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

    scaleUp: async () => {
      await animateTiming(scaling, 2, { duration: 1000 })
      await animateTiming(scaling, 1, { duration: 1000 })
    },
  }))

  return <ReanimatedFastImage style={[styles.Container, table?.isTutorial ? scaleUpStyle : containerStyle]} source={imageSource} />
})

export interface BlockDealersRef {
  getByIndex: () => BlockDealerRef
}

export interface BlockDealersProps {
  ref?: Ref<BlockDealersRef>
  points: PlayerPoints
  duration: DURATION_TYPE
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockDealers = forwardRef((props: BlockDealersProps, ref: Ref<BlockDealersRef>) => {
  const { points, duration, table, blocksNotInitialized } = props

  const dealerRef = useRef<BlockDealerRef>()

  useImperativeHandle(ref, () => ({
    getByIndex: () => dealerRef.current,
  }))

  return (
    <>
      {points.dealers.map((point, index) => (
        <BlockDealer ref={dealerRef} point={point} duration={duration} key={`dealer-${index}`} table={table} blocksNotInitialized={blocksNotInitialized} />
      ))}
    </>
  )
})
