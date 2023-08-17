import React, { Ref, forwardRef, useRef, useImperativeHandle, ForwardedRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, cancelAnimation } from 'react-native-reanimated'
import { Device, images, animateTiming } from '@utils'
import { styles } from './block-dealer-tutorial.styles'
import { PlayerPoints, FloatingPoint } from '../../import/use-game-points'
import { StyleProp, ViewStyle } from 'react-native'
import { DURATION_TYPE } from '../../../poker-table-view-tutorial/poker-table-view-tutorial.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { ReanimatedCustomImage } from '@components'

const VISIBILITY_SCALE = 0.75
const ZOOM_SCALE = 2

export interface BlockDealerTutorialProps {
  point: FloatingPoint
  visible?: boolean
  duration: DURATION_TYPE
  style?: StyleProp<ViewStyle>
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockDealerTutorialRef {
  show: (animate: boolean, seatId?: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  scaleDealerButton: () => Promise<void>
  showBorder: (toValue: number) => void
  scaleBorder: () => Promise<void>
}

export const BlockDealerTutorial = forwardRef((props: BlockDealerTutorialProps, ref: ForwardedRef<BlockDealerTutorialRef>) => {
  const { point, visible = false, duration: DURATION, blocksNotInitialized, table } = props

  const imageSource = images['image_dealer_button']
  const visibility = useSharedValue(visible ? 1 : 0, true)
  const scale = useSharedValue(0, true)
  const border = useSharedValue(0, true)
  const scaleBorder = useSharedValue(0, true)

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

  const scaleButtonStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: interpolate(scale.value, [0, 0.5, 1], [1, ZOOM_SCALE, 1]) },
      ],
    } : {
      translateX: coords.translateX,
      translateY: coords.translateY,
      scaleX: interpolate(scale.value, [0, 0.5, 1], [1, ZOOM_SCALE, 1]),
      scaleY: interpolate(scale.value, [0, 0.5, 1], [1, ZOOM_SCALE, 1]),
    }
  })

  const scaleUpBorder = useAnimatedStyle(() => {
    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: interpolate(scaleBorder.value, [0, 0.5, 1], [1, ZOOM_SCALE, 1]) },
      ],
    } : {
      translateX: coords.translateX,
      translateY: coords.translateY,
      scaleX: interpolate(scaleBorder.value, [0, 0.5, 1], [1, ZOOM_SCALE, 1]),
      scaleY: interpolate(scaleBorder.value, [0, 0.5, 1], [1, ZOOM_SCALE, 1]),
    }
  })

  const borderOpacity = useAnimatedStyle(() => {
    return {
      opacity: border.value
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
      cancelAnimation(scale)
      cancelAnimation(scaleBorder)
      scale.value = 0
      scaleBorder.value = 0
      border.value = 0
    },

    scaleDealerButton: async () => {
      await animateTiming(scale, 1, { duration: DURATION.DEALER_ANIMATE })
    },

    showBorder: async (toValue) => {
      border.value = toValue
    },

    scaleBorder: async () => {
      await animateTiming(scaleBorder, 1, { duration: DURATION.DEALER_ANIMATE })
    }

  }))

  return (
    <>
      <ReanimatedCustomImage style={[styles.Container, styles.ShadowStyle, scaleUpBorder, borderOpacity]} source={images['image_dealer_shadow']} resizeMode={'contain'}/>
      <ReanimatedCustomImage style={[styles.Container, containerStyle, scaleButtonStyle]} source={imageSource} />
    </>
  )
})

export interface BlockDealersTutorialRef {
  getByIndex: () => BlockDealerTutorialRef
}

export interface BlockDealersTutorialProps {
  ref?: Ref<BlockDealersTutorialRef>
  points: PlayerPoints
  duration: DURATION_TYPE
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockDealersTutorial = forwardRef((props: BlockDealersTutorialProps, ref: Ref<BlockDealersTutorialRef>) => {
  const { points, duration, table, blocksNotInitialized } = props

  const dealerRef = useRef<BlockDealerTutorialRef>()

  useImperativeHandle(ref, () => ({
    getByIndex: () => dealerRef.current,
  }))

  return (
    <>
      {points.dealers.map((point, index) => (
        <BlockDealerTutorial ref={dealerRef} point={point} duration={duration} key={`dealer-${index}`} table={table} blocksNotInitialized={blocksNotInitialized} />
      ))}
    </>
  )
})
