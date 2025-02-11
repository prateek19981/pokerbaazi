import React, { forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { Device } from '@utils'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import { useStores } from '@models'

import { styles } from './game-emoji.styles'
import { getEmojiSource } from '@assets'
import { DURATION_BLOCKS } from '../../../../../screens/poker-tables/poker-table-view/poker-table-view.config'
import { UseGamePoints } from '../../import/use-game-points'
import { GamePoint } from '../common/common'

export interface GameEmojiRef {
  reset: () => void
  showEmoji: (emojiId: number, selfEmoji?: boolean) => void
  throwEmoji: (toSeatId: number, emojiId: number) => void
}

export interface GameEmojiProps {
  points: GamePoint[][]
  ref?: Ref<GameEmojiRef>
  seatId: number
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

interface DefaultEmojiInterface {
  emojiId: number
  type: EMOJI_SCALE
}

const DefaultEmojiData: DefaultEmojiInterface = { emojiId: null, type: null }

export const GameEmoji: React.FunctionComponent<GameEmojiProps> = forwardRef((props, ref: Ref<GameEmojiRef>) => {

  const { points, seatId, blocksNotInitialized } = props

  const store = useStores()

  const emojiLottieRef = useRef<CustomLottieViewRef>(null)
  const [emojiData, setEmojiData] = useState<DefaultEmojiInterface>(DefaultEmojiData)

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
    setEmojiData(DefaultEmojiData)
    visibility.value = 0
  }).current

  const showEmoji = useRef((emojiId: number, selfEmoji = false) => {
    const emojiConfig = store.AppStaticConfigStore.emojiConfig
    if (!emojiConfig.sections[0]?.emojis?.includes(emojiId) && !emojiConfig.aicPremium?.includes(emojiId)) return null

    reset()
    large.value = selfEmoji ? EMOJI_SCALE.SELF_EMOJI : EMOJI_SCALE.OPPONENT_EMOJI

    const coords = points[seatId][0]
    coordinates.value = {
      type: 'static',
      pointX1: coords.x,
      pointY1: coords.y,
    }

    setEmojiData({
      emojiId,
      type: selfEmoji ? EMOJI_SCALE.SELF_EMOJI : EMOJI_SCALE.OPPONENT_EMOJI
    })
  }).current

  const throwEmoji = useRef((toSeatId: number, emojiId: number) => {
    reset()
    large.value = EMOJI_SCALE.THROWABLE

    const coords = points[seatId][0]
    const coordsTarget = points[toSeatId][0]

    coordinates.value = {
      type: 'moving',
      pointX1: coords.x,
      pointX2: coordsTarget.x,
      pointY1: coords.y,
      pointY2: coordsTarget.y,
    }

    setEmojiData({
      emojiId,
      type: EMOJI_SCALE.THROWABLE
    })

  }).current

  const onEmojiLoaded = useCallback(() => {
    if (emojiData.emojiId === null) {
      return
    }
    if ([EMOJI_SCALE.OPPONENT_EMOJI, EMOJI_SCALE.SELF_EMOJI].includes(emojiData.type)) {
      visibility.value = withTiming(TimelineConstants.EmojiShow, { duration: TimelineConstants.EmojiShow }, (finished) => {
        if (finished) {
          runOnJS(playLottie)()
          visibility.value = withTiming(TimelineConstants.EmojiHide, { duration: TimelineConstants.EmojiHide - TimelineConstants.EmojiShow }, (finished) => {
            finished && runOnJS(reset)()
          })
        }
      })
    } else if (emojiData.type === EMOJI_SCALE.THROWABLE) {
      visibility.value = withTiming(TimelineConstants.ThrowTravel, { duration: TimelineConstants.ThrowTravel }, () => {
        runOnJS(playLottie)()
        visibility.value = withTiming(TimelineConstants.ThrowHide, { duration: TimelineConstants.ThrowHide - TimelineConstants.ThrowTravel }, (finished) => {
          finished && runOnJS(reset)()
        })
      })
    }
  }, [emojiData])

  useImperativeHandle(ref, () => ({ reset, showEmoji, throwEmoji }))

  if (emojiData.emojiId === null) {
    return null
  }

  return (
    <Animated.View style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <CustomLottieView
        loop={true}
        ref={emojiLottieRef}
        source={getEmojiSource(emojiData.emojiId, true)}
        autoPlay={false}
        style={styles.EmojiStyle}
        onAnimationLoaded={onEmojiLoaded}
      />
    </Animated.View>
  )

})

export interface GameEmojisRef {
  getByIndex: (index: number) => GameEmojiRef
  getAll: () => GameEmojiRef[]
  reposition: () => void
}

export interface GameEmojisProps {
  ref?: Ref<GameEmojisRef>
  points: UseGamePoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const GameEmojis: React.FunctionComponent<GameEmojisProps> = forwardRef((props, ref: Ref<GameEmojisRef>) => {

  const { points, blocksNotInitialized } = props

  const emojisRefs = useRef<GameEmojiRef[]>([])

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setRender] = useState(Date.now())

  useImperativeHandle(ref, () => ({

    getByIndex: (index: number) => emojisRefs.current[index],

    getAll: () => [...emojisRefs.current],

    reposition: () => {
      setRender(Date.now())
    }
  }))

  return (
    <>
      {points.players.map((point, seatId) => (
        <GameEmoji
          ref={ref => { emojisRefs.current[seatId] = ref }}
          seatId={seatId}
          key={`player-emoji-${seatId}`}
          points={points.players}
          blocksNotInitialized={blocksNotInitialized}
        />
      ))}
    </>
  )

})
