import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'

import { PokerTableType } from '@models'
import { colors } from '@theme'
import { delay } from '@utils'

import { PlayerPoints } from '../../../../import/use-game-points'
import { SplashDropParams } from '../../block-splash-the-pot.props'
import { SplashLottie, SplashLottieRef } from '../splash-lottie/splash-lottie'
import { ISplashPotWrapperRef, SplashPotWrapper } from '../splash-pot'
import { SplashThePotAnimationTease } from '../splash-the-pot-animation-tease/splash-the-pot-animation-tease'

import { ISplashData } from './splash-animation.props'
import { styles } from './splash-animation.styles'

export interface SplashAnimationRef {
  showSplashWinnerAnimation: (winnerSeatIds: number[] | string[]) => void
  reset: () => void
  showSplashAnimation: (splashDrop: SplashDropParams, animate: boolean) => void
}

export interface SplashAnimationProps {
  table: PokerTableType
  points: PlayerPoints
  onSplashAnimationStarted: () => void
  onSplashAnimationFinished: () => void
  reset: () => void
}

export const activeBackgroundColor = colors.palette.blackT80
export const darkBackgroundColor = colors.palette.blackT80
export const transparentBackgroundColor = colors.palette.transparent

enum BACKGROUND_DURATIONS {
  NORMAL_FADE_IN = 2700,
  NORMAL_FADE_OUT = 1200,
  MEGA_FADE_IN = 3000,
  MEGA_FADE_OUT = 9200,
  SHOW_DELAY = 860,
  ACTIVE = 1000,
  TRANSPARENT = 500
}

const SplashAnimationComponent = forwardRef((props: SplashAnimationProps, ref: ForwardedRef<SplashAnimationRef>) => {
  const { table, points, onSplashAnimationStarted, onSplashAnimationFinished } = props

  const [splashData, setSplashData] = useState<ISplashData>(null)

  const animationRef = useRef<SplashLottieRef>(null)
  const splashPotWrapperRef = useRef<ISplashPotWrapperRef>(null)

  const backgroundColor = useSharedValue<string>(transparentBackgroundColor)
  const backgroundOpacity = useSharedValue<number>(0)

  const reset = useRef(() => {
    backgroundColor.value = transparentBackgroundColor
    backgroundOpacity.value = withTiming(0, { duration: 10 })
    animationRef.current?.hide()
    setSplashData(null)
    splashPotWrapperRef.current?.setWinnerSeatIds([])
  }).current

  const splashBackgroundAnimatedStyle = useAnimatedStyle(() => ({
    backgroundColor: backgroundColor.value,
    opacity: backgroundOpacity.value
  }), [])

  const onTeaseAnimationFinished = useRef(() => {
    props.reset()
  }).current

  const showSplashWinnerAnimation = useRef(async (winnerSeatIds: number[] | string[] = []) => {
    splashPotWrapperRef.current?.setWinnerSeatIds([''])
    await delay(200)
    splashPotWrapperRef.current?.setWinnerSeatIds(winnerSeatIds)
    animationRef.current?.hide()
  }).current

  const onSplashPotLoad = useRef(() => {
    animationRef.current?.hide()
  }).current

  const onAnimationFinished = useRef(() => {
    onSplashAnimationFinished()
    backgroundColor.value = transparentBackgroundColor
    backgroundOpacity.value = withTiming(0, { duration: 10 })
    setSplashData((prevState) => prevState ? ({ ...prevState, animate: false }) : prevState)
  }).current

  const showSplashAnimation = useRef(async (splashDrop: SplashDropParams, animate: boolean = true) => {
    reset()
    await delay(100)
    setSplashData({ dropAmount: splashDrop.amount, isMegaSplash: splashDrop.isMegaSplash, animate })
  }).current

  useEffect(() => {
    if (splashData?.dropAmount) {
      if (splashData.animate) {
        backgroundOpacity.value = withTiming(1, { duration: 10 })
        animationRef.current?.show()

        const FADE_IN = splashData.isMegaSplash ? BACKGROUND_DURATIONS.MEGA_FADE_IN : BACKGROUND_DURATIONS.NORMAL_FADE_IN
        const FADE_OUT = splashData.isMegaSplash ? BACKGROUND_DURATIONS.MEGA_FADE_OUT : BACKGROUND_DURATIONS.NORMAL_FADE_OUT

        backgroundColor.value = withDelay(
          BACKGROUND_DURATIONS.SHOW_DELAY,
          withTiming(activeBackgroundColor, { duration: BACKGROUND_DURATIONS.ACTIVE }, () => {
            backgroundColor.value = withDelay(
              FADE_IN,
              withTiming(darkBackgroundColor, { duration: 10 }, () => {
                backgroundColor.value = withTiming(activeBackgroundColor, { duration: BACKGROUND_DURATIONS.ACTIVE }, () => {
                  backgroundColor.value = withDelay(
                    FADE_OUT,
                    withTiming(transparentBackgroundColor, { duration: BACKGROUND_DURATIONS.TRANSPARENT })
                  )
                })
              })
            )
          })
        )
      } else {
        onSplashAnimationStarted()
        onSplashAnimationFinished()
      }
    }
  }, [splashData])

  useImperativeHandle(ref, () => ({ showSplashAnimation, showSplashWinnerAnimation, reset }))

  return (
    <>
      {splashData?.dropAmount === 0 && splashData.animate
        ? (
          <SplashThePotAnimationTease
            onTeaseAnimationStarted={onSplashAnimationStarted}
            onTeaseAnimationFinished={onTeaseAnimationFinished}
          />
        )
        : null}
      <SplashPotWrapper
        ref={splashPotWrapperRef}
        splashData={splashData}
        points={points}
        reset={props.reset}
        onSplashPotLoad={onSplashPotLoad}
      />
      <Animated.View pointerEvents="none" style={[styles.Container, splashBackgroundAnimatedStyle]}>
        <SplashLottie
          ref={animationRef}
          table={table}
          splashData={splashData}
          onAnimationFinished={onAnimationFinished}
          onSplashAnimationStarted={onSplashAnimationStarted}
        />
      </Animated.View>
    </>
  )
})

export const SplashAnimation = memo(SplashAnimationComponent)
