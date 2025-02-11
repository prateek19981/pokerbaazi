import React, { forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, { interpolate, runOnJS, SharedValue, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { Device } from '@utils'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import { useStores } from '@models'

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { getPointCoordinates } from '../../import/use-game-points-native'

import { styles } from './block-emoji.styles'
import { getEmojiSource } from '@assets'

const OFFSET_X_EMOJI = 0.92 // Added to move emojis towards center along x-axis.
const OFFSET_X_THROWABLE = 0.98 // Added to move emojis towards center along x-axis.

export interface BlockEmojiRef {
  reset: () => void
  showEmoji: (emojiId: number, selfEmoji?: boolean) => void
  throwEmoji: (toSeatId: number, emojiId: number) => void
  activeEmoji: DefaultEmojiInterface
  throwableFromSeatId: number |null
}

export interface BlockEmojiProps {
  ref?: Ref<BlockEmojiRef>
  points: PlayerPoints
  point: AnimatedPoint
  blocksNotInitialized: SharedValue<boolean>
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
  EmojiHide: DURATION_BLOCKS.EMOJI_SHOW + DURATION_BLOCKS.EMOJI_ANIMATION + DURATION_BLOCKS.EMOJI_HIDE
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

interface DefaultEmojiInterface {
  emojiId: number
  type: EMOJI_SCALE
  loop: boolean
}

const DefaultEmojiData: DefaultEmojiInterface = { emojiId: null, type: null, loop: true }

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = forwardRef((props, ref: Ref<BlockEmojiRef>) => {

  const { points, point, blocksNotInitialized } = props

  const store = useStores()

  const emojiLottieRef = useRef<CustomLottieViewRef>(null)
  const [emojiData, setEmojiData] = useState<DefaultEmojiInterface>(DefaultEmojiData)

  const throwableToSeatId = useRef<number | null>(null)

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
      const y2 = (coordinates.value?.pointY2 + (10 * Device.tableScale)) || 0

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

    return Device.isIOS || blocksNotInitialized.value
      ? {
        opacity,
        transform: [
          { translateX },
          { translateY },
          { scale }
        ]
      }
      : {
        opacity,
        translateX,
        translateY,
        scaleX: scale,
        scaleY: scale
      }
  })

  const playLottie = useRef(() => {
    emojiLottieRef.current?.play()
  }).current

  const reset = useRef(() => {
    setEmojiData(DefaultEmojiData)
    visibility.value = 0
    throwableToSeatId.current = null
  }).current

  const showEmoji = useRef((emojiId: number, selfEmoji = false) => {
    const emojiConfig = store.AppStaticConfigStore.emojiConfig
    if (!emojiConfig.sections[0]?.emojis?.includes(emojiId) && !emojiConfig.aicPremium?.includes(emojiId)) return null

    reset()
    large.value = selfEmoji ? EMOJI_SCALE.SELF_EMOJI : EMOJI_SCALE.OPPONENT_EMOJI

    const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
    coordinates.value = {
      type: 'static',
      pointX1: coords.translateX * OFFSET_X_EMOJI,
      pointY1: coords.translateY
    }

    setEmojiData({
      emojiId,
      type: selfEmoji ? EMOJI_SCALE.SELF_EMOJI : EMOJI_SCALE.OPPONENT_EMOJI,
      loop: !emojiConfig.loopDisabled?.includes(emojiId)
    })
  }).current

  const throwEmoji = useRef((toSeatId: number, emojiId: number) => {
    const throwableConfig = store.AppStaticConfigStore.throwableConfig
    if (!throwableConfig.throwables?.includes(emojiId)) return null

    reset()
    large.value = EMOJI_SCALE.THROWABLE

    const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
    const coordsTarget = getPointCoordinates(points.seats[toSeatId].params.value, point.seatShiftTimeline)
    coordinates.value = {
      type: 'moving',
      pointX1: coords.translateX,
      pointX2: coordsTarget.translateX * OFFSET_X_THROWABLE,
      pointY1: coords.translateY,
      pointY2: coordsTarget.translateY
    }

    throwableToSeatId.current = toSeatId
    setEmojiData({
      emojiId,
      type: EMOJI_SCALE.THROWABLE,
      loop: !throwableConfig.loopDisabled?.includes(emojiId)
    })

  }).current

  const hideEmoji = useCallback(() => {
    if ([EMOJI_SCALE.OPPONENT_EMOJI, EMOJI_SCALE.SELF_EMOJI].includes(emojiData.type)) {
      visibility.value = withTiming(TimelineConstants.EmojiHide, { duration: TimelineConstants.EmojiHide - TimelineConstants.EmojiShow }, (finished) => {
        finished && runOnJS(reset)()
      })
    } else if (emojiData.type === EMOJI_SCALE.THROWABLE) {
      visibility.value = withTiming(TimelineConstants.ThrowHide, { duration: TimelineConstants.ThrowHide - TimelineConstants.ThrowTravel }, (finished) => {
        finished && runOnJS(reset)()
      })
    }
  }, [emojiData.type])

  const onEmojiLoaded = useCallback(() => {
    if (emojiData.emojiId === null) {
      return
    }
    if ([EMOJI_SCALE.OPPONENT_EMOJI, EMOJI_SCALE.SELF_EMOJI].includes(emojiData.type)) {
      visibility.value = withTiming(TimelineConstants.EmojiShow, { duration: TimelineConstants.EmojiShow }, (finished) => {
        if (finished) {
          runOnJS(playLottie)()
          emojiData.loop && runOnJS(hideEmoji)()
        }
      })
    } else if (emojiData.type === EMOJI_SCALE.THROWABLE) {
      visibility.value = withTiming(TimelineConstants.ThrowTravel, { duration: TimelineConstants.ThrowTravel }, () => {
        runOnJS(playLottie)()
        emojiData.loop && runOnJS(hideEmoji)()
      })
    }
  }, [emojiData.type, emojiData.emojiId, emojiData.loop])

  const onEmojiFinished = useCallback(() => {
    if (!emojiData.loop) {
      if ([EMOJI_SCALE.OPPONENT_EMOJI, EMOJI_SCALE.SELF_EMOJI].includes(emojiData.type)) {
        visibility.value = TimelineConstants.EmojiPlay
        visibility.value = withTiming(TimelineConstants.EmojiHide, { duration: TimelineConstants.EmojiHide - TimelineConstants.EmojiPlay }, (finished) => {
          finished && runOnJS(reset)()
        })
      } else if (emojiData.type === EMOJI_SCALE.THROWABLE) {
        visibility.value = TimelineConstants.ThrowPlay
        visibility.value = withTiming(TimelineConstants.ThrowHide, { duration: TimelineConstants.ThrowHide - TimelineConstants.ThrowPlay }, (finished) => {
          finished && runOnJS(reset)()
        })
      }
    }
  }, [emojiData.loop])

  useImperativeHandle(ref, () => ({
    reset, showEmoji, throwEmoji,
    activeEmoji: emojiData,
    throwableFromSeatId: throwableToSeatId.current
  }))

  if (emojiData.emojiId === null) {
    return null
  }

  return (
    <Animated.View style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <CustomLottieView
        loop={emojiData.loop}
        ref={emojiLottieRef}
        source={getEmojiSource(emojiData.emojiId, true)}
        autoPlay={false}
        style={styles.EmojiStyle}
        onAnimationLoaded={onEmojiLoaded}
        onAnimationFinish={onEmojiFinished}
        resizeMode={'contain'}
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
  blocksNotInitialized: SharedValue<boolean>
}

export const BlockEmojis: React.FunctionComponent<BlockEmojisProps> = forwardRef((props, ref: Ref<BlockEmojisRef>) => {

  const { points, blocksNotInitialized } = props

  const emojisRefs = useRef<BlockEmojiRef[]>([])

  useImperativeHandle(ref, () => ({

    getByIndex: (index: number) => emojisRefs.current[index],

    getAll: () => [...emojisRefs.current]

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
