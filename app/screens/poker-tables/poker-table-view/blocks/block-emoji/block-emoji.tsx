import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { Device, animateTiming } from '@utils'
import { CustomLottieView } from '@components'
import { useStores } from "@models"

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { getLottieSource } from '../../../poker-modals/poker-modal-player-details'

import { styles } from './block-emoji.styles'

export interface BlockEmojiRef {
  hide: () => void
  show: (emojiId: number, selfEmoji?: boolean) => void
  throw: (toSeatId: number, objectId: number, enlarge?: boolean) => void
}

export interface BlockEmojiProps {
  points: PlayerPoints
  ref?: Ref<BlockEmojiRef>
  point: AnimatedPoint
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

enum EMOJI_SCALE {
  'SELF_EMOJI',
  'OPPONENT_EMOJI',
  'THROWABLE'
}

const getEmojiScale = (emojiScale: EMOJI_SCALE) => {
  'worklet'

  switch (emojiScale) {
    case EMOJI_SCALE.OPPONENT_EMOJI:
      return 0.67
    case EMOJI_SCALE.THROWABLE:
      return 0.55
    case EMOJI_SCALE.SELF_EMOJI:
    default:
      return 1
  }
}

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = forwardRef((props, ref) => {

  const { points, point, duration: DURATION, blocksNotInitialized } = props

  const store = useStores()

  const lottieRef = useRef(null)
  const containerRef = useRef(null)

  const visibility = useSharedValue(0, true)
  const large = useSharedValue(EMOJI_SCALE.SELF_EMOJI, true)
  const movement = useSharedValue(0, true)
  const coordinates = useSharedValue<any>(null, true)

  useImperativeHandle(ref, () => ({

    hide: async () => {
      await animateTiming(visibility, 0, { duration: DURATION.THROW_OBJECT_HIDE })
      movement.value = 0
      lottieRef.current?.reset()
    },

    show: async (emojiId, selfEmoji = false) => {
      const emojiConfig = store.AppStaticConfigStore.emojiConfig
      if (!emojiConfig.sections[0]?.emojis?.includes(emojiId)) return null

      const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)

      lottieRef.current?.reset()
      large.value = selfEmoji ? EMOJI_SCALE.SELF_EMOJI : EMOJI_SCALE.OPPONENT_EMOJI
      visibility.value = 0
      movement.value = 0

      coordinates.value = {
        type: 'static',
        pointX1: coords.translateX,
        pointY1: coords.translateY,
      }

      lottieRef.current?.setNativeProps({ sourceJson: JSON.stringify(getLottieSource(emojiId, true)) })

      lottieRef.current?.play()
      await animateTiming(visibility, 1, { duration: DURATION.EMOJI_SHOW })
      await animateTiming(visibility, 0, { delay: DURATION.EMOJI_DELAY, duration: DURATION.EMOJI_HIDE }, (finished) => {
        finished && lottieRef.current?.reset()
      })

    },

    throw: async (toSeatId: number, objectId: number, enlarge = false) => {

      const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)

      const coordsTarget = getPointCoordinates(points.seats[toSeatId].params.value, point.seatShiftTimeline)

      lottieRef.current?.reset()
      large.value = EMOJI_SCALE.THROWABLE
      visibility.value = 0
      movement.value = 0

      coordinates.value = {
        type: 'moving',
        pointX1: coords.translateX,
        pointX2: coordsTarget.translateX,
        pointY1: coords.translateY,
        pointY2: coordsTarget.translateY,
      }

      lottieRef.current?.setNativeProps({ sourceJson: JSON.stringify(getLottieSource(objectId, true)) })
      lottieRef.current?.reset()

      await animateTiming(visibility, 1, { duration: DURATION.THROW_OBJECT_SHOW })
      await animateTiming(movement, 1, { duration: DURATION.THROW_OBJECT_TRAVEL })
      // await animateTiming(visibility, 1, { duration: DURATION.THROW_OBJECT_WAIT })
      lottieRef.current?.play()
      await animateTiming(visibility, 0, { delay: DURATION.THROW_OBJECT_ANIMATION, duration: DURATION.THROW_OBJECT_HIDE }, (finished) => {
        finished && lottieRef.current?.reset()
      })

    },

  }))

  const containerStyle = useAnimatedStyle(() => {

    const emojiScale = getEmojiScale(large.value)

    let opacity = visibility.value
    let scale = opacity * emojiScale
    let translateX = 0
    let translateY = 0

    if (coordinates?.value?.type === 'moving') {

      const translateX1 = interpolate(movement.value, [0, 1], [coordinates.value.pointX1, 0])
      const translateX2 = interpolate(movement.value, [0, 1], [0, coordinates.value.pointX2])
      const translateY1 = interpolate(movement.value, [0, 1], [coordinates.value.pointY1, 0])
      const translateY2 = interpolate(movement.value, [0, 1], [0, coordinates.value.pointY2])

      opacity = visibility.value
      scale = interpolate(movement.value, [0, 1], [0.25, 1.0]) * emojiScale
      translateX = interpolate(movement.value, [0, 1], [translateX1, translateX2])
      translateY = interpolate(movement.value, [0, 1], [translateY1, translateY2])

    } else if (coordinates?.value?.type === 'static') {

      translateX = coordinates.value.pointX1
      translateY = coordinates.value.pointY1

    }

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { scale }
      ],
    } : {
      opacity,
      translateX,
      translateY,
      scaleX: scale,
      scaleY: scale,
    }
  })

  return (
    <Animated.View ref={containerRef} pointerEvents={'none'} style={[styles.Container, containerStyle]}>
      <CustomLottieView
        loop={true}
        ref={lottieRef}
        source={undefined}
        // onAnimationFinish={() => console.log('BlockEmoji: Lottie-Finish')}
      />
    </Animated.View>
  )

})

export interface BlockEmojisRef {
  getByIndex: (index) => BlockEmojiRef
  getAll: () => BlockEmojiRef[]
}

export interface BlockEmojisProps {
  ref?: Ref<BlockEmojisRef>
  duration: DURATION_TYPE
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockEmojis: React.FunctionComponent<BlockEmojisProps> = forwardRef((props, ref) => {

  const { points, duration, blocksNotInitialized } = props

  const emojisRefs = useRef<BlockEmojiRef[]>([])

  useImperativeHandle(ref, () => ({

    getByIndex: (index) => emojisRefs.current[index],

    getAll: () => [...emojisRefs.current],

  }))

  return (
    <>
      {points.seats.map((point, seatId) => (
        <BlockEmoji
          blocksNotInitialized={blocksNotInitialized}
          ref={ref => { emojisRefs.current[seatId] = ref }}
          key={`player-emoji-${seatId}`}
          duration={duration}
          point={point}
          points={points}
        />
      ))}
    </>
  )

})
