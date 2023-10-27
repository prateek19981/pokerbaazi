import React, { forwardRef, Ref, useImperativeHandle } from 'react'
import { styles } from './all-in-triangle.styles'
import { animateTiming, Device, images } from '@utils'
import Animated, { Extrapolate, interpolate, interpolateColor, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { CustomImage } from '@components'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { AnimatedPoint } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { colors } from '@theme'

export interface AllInTriangleRef {
  show: (animate: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

export interface AllInTriangleProps {
  ref: Ref<AllInTriangleRef>
  blocksNotInitialized: Animated.SharedValue<boolean>
  point: AnimatedPoint
}

export const AllInTriangle = forwardRef((props: AllInTriangleProps, ref: Ref<AllInTriangleRef>) => {

  const { blocksNotInitialized, point } = props

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const rotateTranslate = useSharedValue(0, true)

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    const translateX = -coords.translateX * (1 - rotateTranslate.value)
    const translateY = -(coords.translateY + 15 * Device.tableScale) * (1 - rotateTranslate.value)

    const backgroundColor = interpolateColor(
      rotateTranslate.value,
      [0, 0.95, 1],
      [colors.palette.transparent, colors.palette.transparent, colors.palette.black75],
    )

    const opacity = interpolate(
      rotateTranslate.value,
      [0, 0.1, 1],
      [0, 1, 1],
      Extrapolate.CLAMP
    )

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      backgroundColor,
      transform: [
        { translateX },
        { translateY },
      ],
    } : {
      opacity,
      backgroundColor,
      translateX,
      translateY,
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate = true) => {
      await animateTiming(rotateTranslate, 1, animate && { duration: DURATION_BLOCKS.PLAYER_STATUS_SHOW })
    },

    hide: async (animate = true) => {
      rotateTranslate.value = 0
    },

    reset: async (animate = true) => {
      rotateTranslate.value = 0
    },
  }))

  return (
    <Animated.View style={[styles.Container, containerStyle]}>
      <CustomImage
        resizeMode={'contain'}
        source={images['image_status_all_in']}
        style={styles.StatusImage}
      />
    </Animated.View>
  )
})
