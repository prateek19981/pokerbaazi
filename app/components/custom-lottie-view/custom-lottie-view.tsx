import { getEmojiSource } from '@assets'
import LottieView, { LottieViewProps } from 'lottie-react-native'
import { AnimationObject } from 'lottie-react-native/src/types'
import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { Animated } from 'react-native'
import Reanimated from 'react-native-reanimated'

export type CustomLottieViewProps = LottieViewProps

export interface CustomLottieViewRef {
  setEmoji: (customEmojiId: number) => void
  setSource: (source: any) => void
  play: (startFrame?: number, endFrame?: number, speed?: number) => void
  reset: () => void
  pause: () => void
  resume: () => void
}

type CustomLottieUriSource = {
  uri: string
}

export type CustomLottieSource = number | string | AnimationObject | CustomLottieUriSource
export const CustomLottieViewComponent = forwardRef((props: CustomLottieViewProps, ref: Ref<CustomLottieViewRef>) => {
  const { source, ...rest } = props

  const lottieViewRef = useRef<LottieView>(null)

  const setSource = useRef((customSource: CustomLottieSource) => {
    if (typeof customSource === 'number' || customSource.uri) {
      lottieViewRef.current?.setSourceDotLottie(customSource)
    } else if (typeof customSource === 'object') {
      lottieViewRef.current?.setSourceJson(JSON.stringify(customSource))
    }
  }).current

  const setEmoji = useRef((customEmojiId: number) => {
    setSource(getEmojiSource(customEmojiId, true))
  }).current

  useImperativeHandle(ref, () => ({
    setSource,
    setEmoji,
    play: lottieViewRef.current?.play,
    reset: lottieViewRef.current?.reset,
    resume: lottieViewRef.current?.resume,
    pause: lottieViewRef.current?.pause
  }))

  return <LottieView ref={lottieViewRef} source={source || { uri: '' }} {...rest} />
})

export const CustomLottieView = memo(CustomLottieViewComponent)

export const ReanimatedLottieView = Reanimated.createAnimatedComponent(CustomLottieView)
export const AnimatedLottieView = Animated.createAnimatedComponent(CustomLottieView)
