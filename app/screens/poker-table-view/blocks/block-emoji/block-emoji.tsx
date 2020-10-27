import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { LottieView } from '@components'
import Preset from '../../../poker-modal-player-details/poker-modal-player-details.presets'
import { PlayerPoints } from '../../import/use-game-points'
import { styles } from './block-emoji.styles'
import { BlockEmojiProps, BlockEmojiRef, EmojiProps } from './block-emoji.props'
import config from '@config'

const Emoji = memo(
  forwardRef((props: EmojiProps, ref: any) => {
    const { point, emojiAnimatedContainerRef, emojiContainerRef, lottieRef, hide, index } = props

    const [emojiSource, setEmojiSource] = useState(Preset.lottie[0].source)

    const anim = useMemo(() => {
      const transform = [{ translateX: point.x }, { translateY: point.y }]
      return {
        transform,
      }
    }, [point])

    const setEmojiId = useCallback(
      id => {
        setEmojiSource(Preset.lottie[id].source)
      },
      [emojiSource],
    )

    useImperativeHandle(ref, () => ({ setEmojiId }))

    return (
      <Animated.View ref={ref => { emojiAnimatedContainerRef[index] = ref }} style={[styles.AnimatedContainer, { transform: anim.transform }]}>
        <View
          ref={ref => {
            emojiContainerRef[index] = ref
          }}
          style={styles.Container}
        >
          <LottieView
            loop={false}
            ref={ref => {
              lottieRef[index] = ref
            }}
            source={emojiSource}
            style={styles.LottieView}
            onAnimationFinish={() => hide(index)}
          />
        </View>
      </Animated.View>
    )
  }),
)

export const BlockEmoji: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockEmojiProps, ref: Ref<BlockEmojiRef>) => {
    const { points } = props
    const emojiAnimatedContainerRef = useRef<Array<any>>([]).current
    const emojiContainerRef = useRef<Array<any>>([]).current
    const emojiComponentRef = useRef<any>([]).current
    const lottieRef = useRef([]).current

    const hide = useRef(seatId => {
      emojiAnimatedContainerRef[seatId] && emojiAnimatedContainerRef[seatId].setNativeProps({ display: 'none' })
      emojiContainerRef[seatId] && emojiContainerRef[seatId].setNativeProps({ display: 'none' })
      lottieRef[seatId] && lottieRef[seatId].pause()
    }).current

    const show = useRef((seatId: number, emojiId: number) => {
      emojiAnimatedContainerRef[seatId] && emojiAnimatedContainerRef[seatId].setNativeProps({ display: 'flex' })
      emojiContainerRef[seatId] && emojiContainerRef[seatId].setNativeProps({ display: 'flex' })
      emojiComponentRef[seatId] && emojiComponentRef[seatId].setEmojiId(emojiId)
      lottieRef[seatId] && lottieRef[seatId].play()
      config.IS_DEV && setTimeout(() => {
        hide(seatId)
      }, 2000)
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        {points.playerImages.map((point, key) => (
          <Emoji
            ref={ref => {
              emojiComponentRef[key] = ref
            }}
            key={`player-emoji-${key}`}
            point={point}
            emojiAnimatedContainerRef={emojiAnimatedContainerRef}
            emojiContainerRef={emojiContainerRef}
            lottieRef={lottieRef}
            hide={hide}
            index={key}
          />
        ))}
      </>
    )
  }),
)
