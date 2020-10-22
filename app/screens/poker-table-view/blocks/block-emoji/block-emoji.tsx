import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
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
  point: {x: Animated.Value, y: Animated.Value}
  emojiRef: any
  lottieRef: any
  hide: (seatId: number) => void
  index: number
  emojiIdRef: any
}

interface BlockEmojiRef {
  show: (seatId: number, index: number) => void
  hide: (index: number) => void
}

const seatEmojiRadius = 75 * Device.tableScale
const Emoji: React.FunctionComponent<EmojiProps> = memo(props => {
  const { point, emojiRef, lottieRef, hide, index, emojiIdRef } = props

  const anim = useMemo(() => {
    const transform = [{ translateX: point.x }, { translateY: point.y }]
    return {
      transform,
    }
  }, [point])
  console.log('emojiIdRef.current', emojiIdRef.current)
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
        source={Preset.lottie[emojiIdRef.current].source}
        style={{ height: seatEmojiRadius, width: seatEmojiRadius }}
        onAnimationFinish={() => hide(index)}
      />
    </Animated.View>
  )
})

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = memo(
  forwardRef((props: BlockEmojiProps, ref: Ref<BlockEmojiRef>) => {
    const { points } = props
    const emojiRef = useRef<Array<View>>([]).current
    const lottieRef = useRef([]).current
    const emojiIdRef = useRef(0)

    const show = useRef((seatId: number, emojiId: number) => {
      emojiIdRef.current = emojiId
      emojiRef[seatId] && emojiRef[seatId].setNativeProps({ display: 'flex' })
    }).current

    const hide = useRef(index => {
      emojiRef[index] && emojiRef[index].setNativeProps({ display: 'none' })
      lottieRef[index] && lottieRef[index].pause()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        {points.playerImages.map((point, key) => (
          <Emoji
            key={`player-emoji-${key}`}
            point={point}
            emojiRef={emojiRef}
            lottieRef={lottieRef}
            hide={hide}
            index={key}
            emojiIdRef={emojiIdRef}
          />
        ))}
      </>
    )
  }),
)
