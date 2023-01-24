import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'

import { CustomTouchableOpacity, CustomLottieView } from '@components'
import { isNumber } from '@utils'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { EmojiPreset, getLottieSource } from '../../../poker-modals/poker-modal-player-details'

import { BlockEmojiProps, BlockEmojiRef, EmojiProps } from './block-emoji.props'
import { styles } from './block-emoji.styles'

const Emoji = memo(forwardRef((props: EmojiProps, ref: any) => {
  const { point, seatId, onPressEmoji } = props
  const [emojiSource, setEmojiSource] = useState(null)

  const opacity = useRef(new Animated.Value(0)).current
  const scale = useRef(new Animated.Value(0)).current
  const lottieRef = useRef(null)
  const emojiAnimatedContainerRef = useRef(null)

  const animationStyle = useMemo(() => {
    return {
      transform: [{ translateX: point.x }, { translateY: point.y }, { scale }],
      opacity
    } as any
  }, [point])

  const hideEmoji = useRef(() => {
    opacity.stopAnimation()
    opacity.setValue(0)

    // Changing zIndex to move behind user avatar
    // https://github.com/airbnb/lottie-android/issues/1387
    // https://sentry.io/organizations/pokerbaazi/issues/2377499676/?project=5711406&query=is%3Aunresolved+user.username%3ADreamabd17&statsPeriod=14d

    scale.setValue(0)
    lottieRef.current?.pause()
    lottieRef.current?.reset()
    emojiAnimatedContainerRef.current?.setNativeProps({ style: { zIndex: 0 } })
  }).current

  const fadeOutEmoji = useRef(() => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: DURATION_BLOCKS.EMOJI_HIDE,
      delay: DURATION_BLOCKS.EMOJI_DELAY,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(hideEmoji)
  }).current

  const fadeInEmoji = useRef(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: DURATION_BLOCKS.EMOJI_SHOW,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(fadeOutEmoji)
  }).current

  const showEmoji = useRef((emojiId, selfEmoji) => {
    const lottiePreset = EmojiPreset.emojis.find((preset) => preset.id === emojiId)
    hideEmoji()
    setEmojiSource({
      lottieSource: getLottieSource(emojiId, true),
      stubImage: lottiePreset?.image || EmojiPreset.emojis[0].image,
      selfEmoji,
    })

  }).current

  const _onPressEmoji = useRef(() => {
    onPressEmoji(seatId)
  }).current

  useEffect(() => {
    if (emojiSource) {
      opacity.stopAnimation()
      // Changing zIndex to move in front of user avatar
      scale.setValue(1)
      emojiAnimatedContainerRef.current?.setNativeProps({ style: { zIndex: Z_INDEX_BLOCKS.EMOJI } })
      fadeInEmoji()
      lottieRef.current?.play()
    }
  }, [emojiSource])

  useImperativeHandle(ref, () => ({ hideEmoji, showEmoji }))
  if (emojiSource) {
    return (
        <CustomTouchableOpacity
          ref={emojiAnimatedContainerRef}
          onPress={_onPressEmoji}
          style={[styles.AnimatedContainer, emojiSource.selfEmoji && styles.AnimatedSelfContainer, animationStyle]}
          activeOpacity={1}
        >
          <CustomLottieView
            loop={true}
            ref={lottieRef}
            source={emojiSource.lottieSource}
            stubImage={emojiSource.stubImage}
            style={[styles.LottieView, emojiSource.selfEmoji && styles.LottieSelfView]}
          />
        </CustomTouchableOpacity>
    )
  } else {
    return null
  }
}))

export const BlockEmoji: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockEmojiProps, ref: Ref<BlockEmojiRef>) => {
    const { points, onPress } = props

    const emojiComponentRef = useRef<any>([]).current

    const hide = useRef(seatId => {
      if (isNumber(seatId)) {
        emojiComponentRef[seatId]?.hideEmoji()
      } else {
        emojiComponentRef.forEach(emojiComponent => emojiComponent?.hideEmoji())
      }
    }).current

    const show = useRef((seatId: number, emojiId: number, selfEmoji: boolean) => {
      emojiComponentRef[seatId]?.showEmoji(emojiId, selfEmoji)
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        {points.playerImages.map((point, key) => (
          <Emoji
            ref={ref => { emojiComponentRef[key] = ref }}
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
