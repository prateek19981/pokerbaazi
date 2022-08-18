import React, { forwardRef, useRef, useImperativeHandle, ForwardedRef, Ref, ComponentClass, useCallback } from 'react'
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, interpolate, runOnJS, Easing } from 'react-native-reanimated'
import { TextInput, TextInputProps, StyleProp, ViewStyle } from 'react-native'
import { images } from '@utils'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { styles, TIMING_HEIGHT, TIMING_CUTOFF } from './block-timing.styles'
import { animateTiming } from '../common/common'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { getPointCoordinates } from '../../import/use-game-points-native'

export interface BlockTimingProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<ViewStyle>
}

export interface BlockTimingRef {
  tick: (callback: (value: number) => void) => void
  show: (animated: boolean, seatId: number, milliseconds: number) => Promise<void>
  hide: () => Promise<void>
  reset: (animation?: boolean) => Promise<void>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput as ComponentClass<TextInputProps, unknown>)

export const BlockTiming = forwardRef((props: BlockTimingProps, ref: ForwardedRef<BlockTimingRef>) => {

  const { point, visible = false, duration: DURATION } = props

  // const textRef = useRef(null)
  const tickCallback = useRef(null)

  const spinningText = useSharedValue(null)
  const spinning = useSharedValue(0)
  const finishing = useSharedValue(0)
  const visibility = useSharedValue(visible ? 1 : 0)

  const updateCallback = useCallback((value) => {
    tickCallback.current && tickCallback.current(value)
  }, [])

  const textLabelProps = useAnimatedProps(() => {
    return { text: `0${spinningText.value}`.slice(-2) } as TextInputProps
  })

  const tickerContainerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    return {
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: 1 + finishing.value * (1 - visibility.value) },
      ],
      opacity: visibility.value
    }
  })

  const spinnerStyle = useAnimatedStyle(() => {

    const currentTime = Math.floor(Math.max(0, spinning.value) / 1000)

    if (spinningText.value !== currentTime) {
      if (currentTime === 0) finishing.value = 1
      spinningText.value = currentTime
      runOnJS(updateCallback)(currentTime)
    }

    const spinningAngle = 180 + interpolate(
      spinning.value % 1000,
      [-250, 0, 1000],
      [90, 0, -360],
      'clamp'
    )

    return {
      transform: [
        { rotateZ: `${spinningAngle}deg` }
      ]
    }

  })

  const cutoffStyle = useAnimatedStyle(() => ({
    height: finishing.value ? TIMING_HEIGHT : TIMING_CUTOFF,
  }))

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    tick: (callback: (value: number) => void) => {
      tickCallback.current = callback
    },

    show: async (animated: boolean, seatId: number, milliseconds: number) => {

      point.seatId = seatId

      spinningText.value = null
      spinning.value = milliseconds
      finishing.value = 0
      visibility.value = 0
      tickCallback.current = null

      await Promise.all([
        animateTiming(spinning, 1000 - DURATION.TIMING_HIDE, {
          duration: milliseconds,
          easing: Easing.linear,
        }),
        new Promise(async (resolve) => { // eslint-disable-line no-async-promise-executor
          await animateTiming(visibility, 1, animated && { duration: DURATION.TIMING_SHOW })
          await animateTiming(visibility, 0, { duration: animated ? 2 * DURATION.TIMING_HIDE : 0, delay: milliseconds - DURATION.TIMING_SHOW - DURATION.TIMING_HIDE })
          finishing.value = 0
          resolve(null)
        })
      ])

    },

    hide: async () => {
      finishing.value = 0
      await animateTiming(visibility, 0, { duration: DURATION.TIMING_HIDE })
      tickCallback.current = null
    },

    reset: async () => {
      finishing.value = 0
      await animateTiming(visibility, 0, { duration: DURATION.RESET })
      tickCallback.current = null
    },

  }))

  return (
    <>
      <ReanimatedFastImage style={[styles.GlowImage, tickerContainerStyle]} resizeMode={'contain'} source={images['image_winner_top_glow']} />
      <Animated.View pointerEvents={'none'} style={[styles.Container, tickerContainerStyle]}>
        <Animated.View style={[styles.Overflow, cutoffStyle]}>
          <AnimatedTextInput style={styles.AmountTextInput} animatedProps={textLabelProps} editable={false} underlineColorAndroid={null}/>
          <ReanimatedFastImage style={[styles.Spinner, spinnerStyle]} resizeMode={'contain'} source={images['image_progress']} />
        </Animated.View>
      </Animated.View>
    </>
  )

})

export interface BlockTimingsProps {
  ref?: Ref<BlockTimingsRef>,
  duration: DURATION_TYPE,
  points: PlayerPoints
}

export interface BlockTimingsRef {
  getByIndex: () => BlockTimingRef
}

export const BlockTimings = forwardRef((props: BlockTimingsProps, ref: Ref<BlockTimingsRef>) => {

  const { points, duration } = props

  const timingRef = useRef<BlockTimingRef>()

  useImperativeHandle(ref, () => ({
    getByIndex: () => timingRef.current
  }))

  return (
    <>
      {points.timings.map((point, index) => (
        <BlockTiming key={`timing-${index}`} ref={timingRef} point={point} duration={duration}/>
      ))}
    </>
  )

})
