import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef } from 'react'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { PokerTableViewNew } from '../../../../../../../models/poker-tables/poker-table-view-new'
import { ISplashData } from '../splash-animation/splash-animation.props'
import {
  SplashThePotAnimationLottie,
  SplashThePotAnimationLottieRef
} from '../splash-the-pot-animation-lottie/splash-the-pot-animation-lottie'

import { styles } from './splash-lottie.styles.ts'

export interface SplashLottieRef {
  show: () => void
  hide: () => void
}

interface SplashLottieProps {
  table: PokerTableViewNew
  splashData: ISplashData
  onSplashAnimationStarted: () => void
  onAnimationFinished: () => void
}

const SplashLottieComponent = forwardRef((props: SplashLottieProps, ref: ForwardedRef<SplashLottieRef>) => {
  const { table, splashData, onSplashAnimationStarted, onAnimationFinished } = props

  const splashAnimationRef = useRef<SplashThePotAnimationLottieRef>(null)
  const animationOpacity = useSharedValue<number>(0, true)

  const splashAnimationStyle = useAnimatedStyle(() => {
    return { opacity: animationOpacity.value }
  })

  const show = useRef(() => {
    animationOpacity.value = withTiming(1, { duration: 10 })
  }).current

  const hide = useRef(() => {
    animationOpacity.value = withTiming(0, { duration: 10 })
    splashAnimationRef.current?.reset()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (splashData?.animate && splashData?.dropAmount) {
    return (
      <Reanimated.View style={[styles.SplashAnimationContainer, splashAnimationStyle]}>
        <SplashThePotAnimationLottie
          ref={splashAnimationRef}
          onAnimationFinished={onAnimationFinished}
          onSplashAnimationStarted={onSplashAnimationStarted}
          table={table}
          splashData={splashData}
        />
      </Reanimated.View>
    )
  }

  return null
})

export const SplashLottie = memo(SplashLottieComponent)
