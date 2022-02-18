import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { CustomTouchableOpacity, LottieView } from '@components'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import Preset from '../../../poker-modals/poker-modal-player-details/poker-modal-player-details.presets'

import { styles } from './block-emoji.styles'
import { BlockEmojiProps, BlockEmojiRef, EmojiProps } from './block-emoji.props'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(CustomTouchableOpacity)

const Emoji = memo(
  forwardRef((props: EmojiProps, ref: any) => {
    const { point, seatId, onPressEmoji } = props

    const [emojiSource, setEmojiSource] = useState({
      lottieSource: Preset.lotties[0].source,
      stubImage: Preset.lotties[0].image,
      selfEmoji: false,
    })

    const lottieRef = useRef([]).current
    const opacity = useRef(new Animated.Value(0)).current
    const scale = useRef(new Animated.Value(0)).current
    const emojiAnimatedContainerRef = useRef<Array<any>>([]).current

    const anim = useMemo(() => {
      const transform = [{ translateX: point.x }, { translateY: point.y }, { scale }]
      return {
        transform,
      }
    }, [point])

    const setEmojiId = useCallback(
      (id, selfEmoji) => {
        const lottie = Preset.lotties.find(lottie => lottie.id === id)
        setEmojiSource({
          lottieSource: lottie?.source || Preset.lotties[0].source,
          stubImage: lottie?.image || Preset.lotties[0].image,
          selfEmoji,
        })
      },
      [emojiSource],
    )

    const hideEmoji = useRef(() => {
      lottieRef[seatId] && lottieRef[seatId].pause()
      lottieRef[seatId] && lottieRef[seatId].reset()
      // Changing zIndex to move behind user avatar
      // https://github.com/airbnb/lottie-android/issues/1387
      // https://sentry.io/organizations/pokerbaazi/issues/2377499676/?project=5711406&query=is%3Aunresolved+user.username%3ADreamabd17&statsPeriod=14d
      scale.setValue(0)
      emojiAnimatedContainerRef[seatId] && emojiAnimatedContainerRef[seatId].setNativeProps({ style: { zIndex: 0 } })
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
      opacity.stopAnimation()
      // Changing zIndex to move in front of user avatar
      scale.setValue(1)
      emojiAnimatedContainerRef[seatId] && emojiAnimatedContainerRef[seatId].setNativeProps({ style: { zIndex: Z_INDEX_BLOCKS.EMOJI } })
      fadeInEmoji()
      lottieRef[seatId] && lottieRef[seatId].play()
    }).current

    const _onPressEmoji = () => {
      onPressEmoji(seatId)
    }

    useImperativeHandle(ref, () => ({ setEmojiId, hideEmoji, showEmoji }))
    return (
      <AnimatedTouchableOpacity
        ref={ref => { emojiAnimatedContainerRef[seatId] = ref }}
        onPress={_onPressEmoji}
        style={[styles.AnimatedContainer, emojiSource.selfEmoji && styles.AnimatedSelfContainer, { transform: anim.transform, opacity }]}
        activeOpacity={1}
      >
        <LottieView
          loop={true}
          ref={ref => { lottieRef[seatId] = ref }}
          source={emojiSource.lottieSource}
          stubImage={emojiSource.stubImage}
          style={[styles.LottieView, emojiSource.selfEmoji && styles.LottieSelfView]}
        />

      </AnimatedTouchableOpacity>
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
