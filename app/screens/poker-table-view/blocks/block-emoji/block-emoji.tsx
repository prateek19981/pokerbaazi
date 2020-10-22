import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { LottieView } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'
import Preset from '../../../poker-modal-opponent/poker-modal-opponent.presets'
import { PlayerPoints } from '../../import/use-game-points'

interface BlockEmojiProps {
  points: PlayerPoints
  emojiRef: any
  lottieRef: any
}

interface EmojiProps {
  point: {x: Animated.Value, y: Animated.Value} | any
  emojiRef: any
  lottieRef: any
  hide: (seatId: number) => void
  index: number
}

interface EmojiRef {
  current: {}
  setEmojiId: (emojiId: number) => void
}

interface BlockEmojiRef {
  show: (seatId: number, index: number) => void
  hide: (index: number) => void
}

const seatEmojiRadius = 75 * Device.tableScale
const Emoji = memo(forwardRef((props: EmojiProps, ref: any) => {
  const { point, emojiRef, lottieRef, hide, index } = props

  const [emojiSource, setEmojiSource] = useState(Preset.lottie[0].source)

  const anim = useMemo(() => {
    const transform = [{ translateX: point.x }, { translateY: point.y }]
    return {
      transform,
    }
  }, [point])

  const setEmojiId = useCallback((id) => {
    setEmojiSource(Preset.lottie[id].source)
  }, [emojiSource])

  useImperativeHandle(ref, () => ({ setEmojiId }))

  return (
    <Animated.View
      ref={ref => {
        emojiRef[index] = ref
      }}
      style={[
        {
          position: 'absolute',
          zIndex: 100,
          top: Device.tableHeight / 2 - seatEmojiRadius / 2,
          left: Device.tableWidth / 2 - seatEmojiRadius / 2,
          height: seatEmojiRadius,
          width: seatEmojiRadius,
          display: 'none'
        },
        { transform: anim.transform },
      ]}
    >
      <LottieView
        loop={false}
        ref={ref => {
          lottieRef[index] = ref
        }}
        source={emojiSource}
        style={{ height: seatEmojiRadius, width: seatEmojiRadius }}
        onAnimationFinish={() => hide(index)}
      />
    </Animated.View>
  )
}))

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = memo(
  forwardRef((props: BlockEmojiProps, ref: Ref<BlockEmojiRef>) => {
    const { points } = props
    const emojiContainerRef = useRef<Array<any>>([]).current
    const emojiComponentRef = useRef<any>([]).current
    const lottieRef = useRef([]).current

    const show = useRef((seatId: number, emojiId: number) => {
      emojiContainerRef[seatId] && emojiContainerRef[seatId].setNativeProps({ display: 'flex' })
      emojiComponentRef[seatId] && emojiComponentRef[seatId].setEmojiId(emojiId)
      lottieRef[seatId] && lottieRef[seatId].play()
    }).current

    const hide = useRef(index => {
      emojiContainerRef[index] && emojiContainerRef[index].setNativeProps({ display: 'none' })
      lottieRef[index] && lottieRef[index].pause()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        {points.playerImages.map((point, key) => (
          <Emoji
            ref={ref => { emojiComponentRef[key] = ref }}
            key={`player-emoji-${key}`}
            point={point}
            emojiRef={emojiContainerRef}
            lottieRef={lottieRef}
            hide={hide}
            index={key}
          />
        ))}
      </>
    )
  }),
)
