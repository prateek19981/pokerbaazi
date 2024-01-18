import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { Device } from '@utils'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import { useStores } from '@models'

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_BLOCKS } from '../../poker-table-view-tutorial.config'
import { getPointCoordinates } from '../../import/use-game-points-native'

import { styles } from './block-emoji.styles'

export interface BlockEmojiRef {
  reset: () => void
  showEmoji: (emojiId: number, selfEmoji?: boolean) => void
  throwEmoji: (toSeatId: number, emojiId: number) => void
}

export interface BlockEmojiProps {
  ref?: Ref<BlockEmojiRef>
  points: PlayerPoints
  point: AnimatedPoint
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

const TimelineConstants = {
  ThrowStart: 0,
  ThrowShow: DURATION_BLOCKS.THROW_OBJECT_SHOW,
  ThrowTravel: DURATION_BLOCKS.THROW_OBJECT_SHOW + DURATION_BLOCKS.THROW_OBJECT_TRAVEL,
  ThrowPlay: DURATION_BLOCKS.THROW_OBJECT_SHOW + DURATION_BLOCKS.THROW_OBJECT_TRAVEL + DURATION_BLOCKS.THROW_OBJECT_ANIMATION,
  ThrowHide: DURATION_BLOCKS.THROW_OBJECT_SHOW + DURATION_BLOCKS.THROW_OBJECT_TRAVEL + DURATION_BLOCKS.THROW_OBJECT_ANIMATION + DURATION_BLOCKS.THROW_OBJECT_HIDE,
  EmojiStart: 0,
  EmojiShow: DURATION_BLOCKS.EMOJI_SHOW,
  EmojiPlay: DURATION_BLOCKS.EMOJI_SHOW + DURATION_BLOCKS.EMOJI_ANIMATION,
  EmojiHide: DURATION_BLOCKS.EMOJI_SHOW + DURATION_BLOCKS.EMOJI_ANIMATION + DURATION_BLOCKS.EMOJI_HIDE,
}

const EmojiRange = [
  TimelineConstants.EmojiStart,
  TimelineConstants.EmojiShow,
  TimelineConstants.EmojiPlay,
  TimelineConstants.EmojiHide
]

const ThrowRange = [
  TimelineConstants.ThrowStart,
  TimelineConstants.ThrowShow,
  TimelineConstants.ThrowTravel,
  TimelineConstants.ThrowPlay,
  TimelineConstants.ThrowHide
]

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = forwardRef((props, ref: Ref<BlockEmojiRef>) => {

  const { points, point, blocksNotInitialized } = props

  const store = useStores()

  const emojiLottieRef = useRef<CustomLottieViewRef>(null)

  const visibility = useSharedValue(0, true)
  const large = useSharedValue(EMOJI_SCALE.SELF_EMOJI, true)
  const coordinates = useSharedValue<any>(null, true)

  const containerStyle = useAnimatedStyle(() => {

    let opacity = 0
    let translateX = 0
    let translateY = 0

    if (coordinates?.value?.type === 'moving') {

      const x1 = coordinates.value?.pointX1 || 0
      const x2 = coordinates.value?.pointX2 || 0
      const y1 = coordinates.value?.pointY1 || 0
      const y2 = coordinates.value?.pointY2 || 0

      const translateX1 = interpolate(visibility.value, ThrowRange, [x1, x1, 0, 0, 0])
      const translateX2 = interpolate(visibility.value, ThrowRange, [0, 0, x2, x2, x2])
      const translateY1 = interpolate(visibility.value, ThrowRange, [y1, y1, 0, 0, 0])
      const translateY2 = interpolate(visibility.value, ThrowRange, [0, 0, y2, y2, y2])

      opacity = interpolate(visibility.value, ThrowRange, [0, 1, 1, 1, 0])
      translateX = interpolate(visibility.value, ThrowRange, [translateX1, translateX1, translateX2, translateX2, translateX2])
      translateY = interpolate(visibility.value, ThrowRange, [translateY1, translateY1, translateY2, translateY2, translateY2])

    }
    else if (coordinates?.value?.type === 'static') {
      opacity = interpolate(visibility.value, EmojiRange, [0, 1, 1, 0])
      translateX = coordinates.value?.pointX1 || 0
      translateY = coordinates.value?.pointY1 || 0
    }

    const emojiScale = getEmojiScale(large.value)
    const scale = opacity * emojiScale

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

  const playLottie = useRef(() => {
    emojiLottieRef.current?.play()
  }).current

  const reset = useRef(() => {
    visibility.value = 0
    emojiLottieRef.current?.pause()
    emojiLottieRef.current?.reset()
  }).current

  const showEmoji = useRef((emojiId: number, selfEmoji = false) => {
    const emojiConfig = store.AppStaticConfigStore.emojiConfig
    if (!emojiConfig.sections[0]?.emojis?.includes(emojiId)) return null

    reset()
    large.value = selfEmoji ? EMOJI_SCALE.SELF_EMOJI : EMOJI_SCALE.OPPONENT_EMOJI

    const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
    coordinates.value = {
      type: 'static',
      pointX1: coords.translateX,
      pointY1: coords.translateY,
    }

    emojiLottieRef.current?.setEmoji(emojiId)
    playLottie()

    visibility.value = withTiming(TimelineConstants.EmojiHide, { duration: TimelineConstants.EmojiHide }, (finished) => {
      finished && runOnJS(reset)()
    })
  }).current

  const throwEmoji = useRef((toSeatId: number, emojiId: number) => {
    reset()
    emojiLottieRef.current?.setEmoji(emojiId)
    large.value = EMOJI_SCALE.THROWABLE

    const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
    const coordsTarget = getPointCoordinates(points.seats[toSeatId].params.value, point.seatShiftTimeline)
    coordinates.value = {
      type: 'moving',
      pointX1: coords.translateX,
      pointX2: coordsTarget.translateX,
      pointY1: coords.translateY,
      pointY2: coordsTarget.translateY,
    }

    visibility.value = withTiming(TimelineConstants.ThrowTravel, { duration: TimelineConstants.ThrowTravel }, () => {
      runOnJS(playLottie)()
      visibility.value = withTiming(TimelineConstants.ThrowHide, { duration: TimelineConstants.ThrowHide - TimelineConstants.ThrowTravel }, (finished) => {
        finished && runOnJS(reset)()
      })
    })
  }).current

  useImperativeHandle(ref, () => ({ reset, showEmoji, throwEmoji }))

  return (
    <Animated.View style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <CustomLottieView
        loop={true}
        ref={emojiLottieRef}
        source={null}
        autoPlay={false}
        style={styles.EmojiStyle}
      />
    </Animated.View>
  )

})

export interface BlockEmojisRef {
  getByIndex: (index: number) => BlockEmojiRef
  getAll: () => BlockEmojiRef[]
}

export interface BlockEmojisProps {
  ref?: Ref<BlockEmojisRef>
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockEmojis: React.FunctionComponent<BlockEmojisProps> = forwardRef((props, ref: Ref<BlockEmojisRef>) => {

  const { points, blocksNotInitialized } = props

  const emojisRefs = useRef<BlockEmojiRef[]>([])

  useImperativeHandle(ref, () => ({

    getByIndex: (index: number) => emojisRefs.current[index],

    getAll: () => [...emojisRefs.current],

  }))

  return (
    <>
      {points.seats.map((point, seatId) => (
        <BlockEmoji
          blocksNotInitialized={blocksNotInitialized}
          ref={ref => { emojisRefs.current[seatId] = ref }}
          key={`player-emoji-${seatId}`}
          point={point}
          points={points}
        />
      ))}
    </>
  )

})
