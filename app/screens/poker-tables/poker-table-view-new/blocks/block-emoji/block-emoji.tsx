import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { CustomLottieView } from '@components'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { styles } from './block-emoji.styles'
import { Device } from '@utils'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { EmojiPreset } from '../../../poker-modals/poker-modal-player-details'

export interface BlockEmojiRef {
  hide: () => void
  show: (emojiId: number, selfEmoji?: boolean) => void
  throw: (toSeatId: number, objectId: number, enlarge?: boolean) => void
}

export interface BlockEmojiProps {
  ref?: Ref<BlockEmojiRef>
  point: AnimatedPoint
  duration: DURATION_TYPE
}

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = forwardRef((props, ref) => {

  const { point, duration: DURATION } = props

  const lottieRef = useRef(null)
  const containerRef = useRef(null)

  const visibility = useSharedValue(0, true)
  const large = useSharedValue(0, true)
  const movement = useSharedValue(0, true)
  const coordinates = useSharedValue<any>(null, true)

  useImperativeHandle(ref, () => ({

    hide: async () => {
      await animateTiming(visibility, 0, { duration: DURATION.THROW_OBJECT_HIDE })
      movement.value = 0
      lottieRef.current?.reset()
    },

    show: async (emojiId, selfEmoji = false) => {

      const coords = getPointCoordinates(
        point.params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )

      lottieRef.current?.reset()
      large.value = selfEmoji ? 1 : 0
      visibility.value = 0
      movement.value = 0

      coordinates.value = {
        type: 'static',
        pointX1: coords.translateX,
        pointY1: coords.translateY,
      }

      const lottie = EmojiPreset.lotties.find(lottie => lottie.id === emojiId)
      const source = lottie?.source || EmojiPreset.lotties[0].source

      lottieRef.current?.setNativeProps({ sourceJson: JSON.stringify(source) })

      lottieRef.current?.play()
      await animateTiming(visibility, 1, { duration: DURATION.EMOJI_SHOW })
      await animateTiming(visibility, 0, { delay: DURATION.EMOJI_DELAY, duration: DURATION.EMOJI_HIDE }, (finished) => {
        finished && lottieRef.current?.reset()
      })

    },

    throw: async (toSeatId: number, objectId: number, enlarge = false) => {

      const coords = getPointCoordinates(
        point.params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )

      const coordsTarget = getPointCoordinates(
        point.points.seats[toSeatId].params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )

      lottieRef.current?.reset()
      large.value = enlarge ? 1 : 0
      visibility.value = 0
      movement.value = 0

      coordinates.value = {
        type: 'moving',
        pointX1: coords.translateX,
        pointX2: coordsTarget.translateX,
        pointY1: coords.translateY,
        pointY2: coordsTarget.translateY,
      }

      const throwingObject = EmojiPreset.throwingObjects.find(throwingObject => throwingObject.id === objectId)
      const source = throwingObject?.source || EmojiPreset.throwingObjects[0].source

      lottieRef.current?.setNativeProps({ sourceJson: JSON.stringify(source) })

      lottieRef.current?.play()
      await animateTiming(visibility, 1, { duration: DURATION.THROW_OBJECT_SHOW })
      await animateTiming(movement, 1, { duration: DURATION.THROW_OBJECT_TRAVEL })
      await animateTiming(visibility, 0, { delay: DURATION.THROW_OBJECT_ANIMATION, duration: DURATION.THROW_OBJECT_HIDE }, (finished) => {
        finished && lottieRef.current?.reset()
      })

    },

  }))

  const containerStyle = useAnimatedStyle(() => {

    let opacity = visibility.value
    let scale = opacity * (large.value ? 1 : 100 / 150)
    let translateX = 0
    let translateY = 0

    if (coordinates?.value?.type === 'moving') {

      const translateX1 = interpolate(movement.value, [0, 1], [coordinates.value.pointX1, 0])
      const translateX2 = interpolate(movement.value, [0, 1], [0, coordinates.value.pointX2])
      const translateY1 = interpolate(movement.value, [0, 1], [coordinates.value.pointY1, 0])
      const translateY2 = interpolate(movement.value, [0, 1], [0, coordinates.value.pointY2])

      opacity = visibility.value
      scale = interpolate(movement.value, [0, 1], [0.25, 1.0]) * (large.value ? 1 : 100 / 150)
      translateX = interpolate(movement.value, [0, 1], [translateX1, translateX2])
      translateY = interpolate(movement.value, [0, 1], [translateY1, translateY2])

    } else if (coordinates?.value?.type === 'static') {

      translateX = coordinates.value.pointX1
      translateY = coordinates.value.pointY1

    }

    return Device.isIOS ? {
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
}

export const BlockEmojis: React.FunctionComponent<BlockEmojisProps> = forwardRef((props, ref) => {

  const { points, duration } = props

  const emojisRefs = useRef<BlockEmojiRef[]>([])

  useImperativeHandle(ref, () => ({

    getByIndex: (index) => emojisRefs.current[index],

    getAll: () => [...emojisRefs.current],

  }))

  return (
    <>
      {points.seats.map((point, seatId) => (
        <BlockEmoji
          ref={ref => { emojisRefs.current[seatId] = ref }}
          key={`player-emoji-${seatId}`}
          duration={duration}
          point={point}
        />
      ))}
    </>
  )

})
