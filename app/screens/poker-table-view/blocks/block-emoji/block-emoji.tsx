import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, View, TouchableOpacity } from 'react-native'
import { LottieView } from '@components'
// FIXME: Animation should not depend on modal preset
import Preset from '../../../poker-modal-player-details/poker-modal-player-details.presets'
// import { PlayerPoints } from '../../import/use-game-points'
import { styles } from './block-emoji.styles'
import { BlockEmojiProps, BlockEmojiRef, EmojiProps } from './block-emoji.props'
import { config } from '@config'
import { DURATION_BLOCKS } from '../../poker-table-view.config'

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)

const Emoji = memo(
  forwardRef((props: EmojiProps, ref: any) => {
    const { point, seatId, onPressEmoji } = props

    const emojiAnimatedContainerRef = useRef<Array<any>>([]).current
    const emojiContainerRef = useRef<Array<any>>([]).current
    const lottieRef = useRef([]).current

    const [emojiSource, setEmojiSource] = useState({
      lottieSource: Preset.lottie[0].source,
      stubImage: Preset.lottie[0].image,
      selfEmoji: false,
    })
    const opacity = useRef(new Animated.Value(0)).current

    const anim = useMemo(() => {
      const transform = [{ translateX: point.x }, { translateY: point.y }]
      return {
        transform,
      }
    }, [point])

    const setEmojiId = useCallback(
      (id, selfEmoji) => {
        setEmojiSource({
          lottieSource: Preset.lottie[id].source,
          stubImage: Preset.lottie[id].image,
          selfEmoji,
        })
      },
      [emojiSource],
    )

    const hideEmoji = useRef(() => {
      lottieRef[seatId] && lottieRef[seatId].pause()
      lottieRef[seatId] && lottieRef[seatId].reset()
      emojiAnimatedContainerRef[seatId] && emojiAnimatedContainerRef[seatId].setNativeProps({ display: 'none' })
      emojiContainerRef[seatId] && emojiContainerRef[seatId].setNativeProps({ display: 'none' })
    }).current

    const fadeOutEmoji = () => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: DURATION_BLOCKS.EMOJI_HIDE,
        delay: 3500,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(hideEmoji)
    }

    const fadeInEmoji = () => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: DURATION_BLOCKS.EMOJI_SHOW,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(fadeOutEmoji)
    }

    const showEmoji = useRef(() => {
      emojiAnimatedContainerRef[seatId] && emojiAnimatedContainerRef[seatId].setNativeProps({ display: 'flex' })
      emojiContainerRef[seatId] && emojiContainerRef[seatId].setNativeProps({ display: 'flex' })
      fadeInEmoji()
      lottieRef[seatId] && lottieRef[seatId].play()
    }).current

    const _onPressEmoji = () => {
      hideEmoji()
      onPressEmoji(seatId)
    }

    useImperativeHandle(ref, () => ({ setEmojiId, hideEmoji, showEmoji }))
    return (
      <AnimatedTouchable
        onPress={_onPressEmoji}
        ref={ref => {
          emojiAnimatedContainerRef[seatId] = ref
        }}
        style={[styles.AnimatedContainer, emojiSource.selfEmoji && styles.AnimatedSelfContainer, { transform: anim.transform, opacity: opacity }]}
      >
        <View
          ref={ref => {
            emojiContainerRef[seatId] = ref
          }}
          style={styles.Container}
        >
          <LottieView
            loop={true}
            ref={ref => {
              lottieRef[seatId] = ref
            }}
            source={emojiSource.lottieSource}
            stubImage={emojiSource.stubImage}
            style={[styles.LottieView, emojiSource.selfEmoji && styles.LottieSelfView]}
            // onAnimationFinish={hideEmoji}
          />
        </View>
      </AnimatedTouchable>
    )
  }),
)

export const BlockEmoji: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockEmojiProps, ref: Ref<BlockEmojiRef>) => {
    const { points, onPress } = props

    const emojiComponentRef = useRef<any>([]).current

    const hide = useRef(seatId => {
      emojiComponentRef[seatId] && emojiComponentRef[seatId].hideEmoji()
    }).current

    const show = useRef((seatId: number, emojiId: number, selfEmoji: boolean) => {
      emojiComponentRef[seatId] && emojiComponentRef[seatId].setEmojiId(emojiId, selfEmoji)
      emojiComponentRef[seatId] && emojiComponentRef[seatId].showEmoji()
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
            seatId={key}
            onPressEmoji={onPress}
          />
        ))}
      </>
    )
  }),
)
