import { CustomImage, CustomLinearGradient, CustomLottieView, GradientText } from '@components'
import { colors } from '@theme'
import React, { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useRef, useState, JSX } from 'react'
import Reanimated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { GRADIENT_COLOR, styles } from './block-tournament-start.styles'
import { Text } from 'react-native'
import { AudioPlayer } from '@utils'
import { Lotties } from '@assets'

const AnimateSize = {
  TOURNEY_TEXT_OPACITY: [0, 0.5, 1],
  TOURNEY_TEXT_SCALE: [0, 1],
  NUMBER_SHAKE: [0, 0, -2, 2, -2, 0],
  NUMBER_SCALE: [0, 0.25, 0.5, 0.75, 1, 1],
  NUMBER_TRANSLATE: [0, 20, 15, 10, 5, 0],
  DEFAULT: [0, 0, 0, 0, 0, 0]
}
const AnimateSequence = {
  TOURNEY_TEXT_OPACITY: [0, 0.5, 1],
  NUMBER_SHAKE: [0, 1, 1.25, 1.5, 1.75, 2],
  DEFAULT: [0, 0.25, 0.5, 0.75, 1, 2]
}

const Duration = {
  ANIMATION_DURATION: 300,
  SHAKE_ANIMATION_DURATION: 600,
  INTERVAL_DELAY: 1000,
  SHAKE_THRESHOLD: 5
}

export interface BlockTournamentStartRef {
  show: (time: number) => void
  hide: () => void
}

const CONTAINER_COLORS = [colors.palette.transparent, colors.palette.black75, colors.palette.transparent]

const TournamentStartTextComponent = ({ onlyBackground = false }): JSX.Element => {
  const timeline = useSharedValue(0)
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(timeline.value, AnimateSequence.TOURNEY_TEXT_OPACITY, AnimateSize.TOURNEY_TEXT_OPACITY),
    transform: [{ scale: interpolate(timeline.value, [0, 1], AnimateSize.TOURNEY_TEXT_SCALE) }]
  }))

  useEffect(() => {
    timeline.value = 0
    timeline.value = withTiming(1, { duration: 300 })

    return (): void => {
      cancelAnimation(timeline)
    }
  }, [onlyBackground])

  return (
    <Reanimated.View style={[styles.TournamentStartsContainer, animatedStyle]}>
      <CustomLinearGradient style={styles.TournamentStartsContainerGradient} colors={CONTAINER_COLORS} useAngle angle={90}>
        {!onlyBackground && (
          <CustomImage source={require('./assets/tourney_start_in.webp')} resizeMode="cover" style={styles.TournamentStartsImage} />
        )}
      </CustomLinearGradient>
    </Reanimated.View>
  )
}

const DigitComponent = ({ digit }: { digit: number }): JSX.Element | null => {
  const timeline = useSharedValue(0)

  const shakeNumber = digit > 0 && digit <= Duration.SHAKE_THRESHOLD
  const digitStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(timeline.value, AnimateSequence.NUMBER_SHAKE, shakeNumber ? AnimateSize.NUMBER_SHAKE : AnimateSize.DEFAULT)
      },
      { scale: interpolate(timeline.value, AnimateSequence.DEFAULT, AnimateSize.NUMBER_SCALE) },
      { translateY: interpolate(timeline.value, AnimateSequence.DEFAULT, AnimateSize.NUMBER_TRANSLATE) }
    ]
  }))

  useEffect(() => {
    timeline.value = 0
    timeline.value = withTiming(2, { duration: shakeNumber ? Duration.SHAKE_ANIMATION_DURATION : Duration.ANIMATION_DURATION })

    return (): void => {
      cancelAnimation(timeline)
    }
  }, [digit])

  if (digit === 0) return null

  return (
    <>
      <Reanimated.View style={[styles.DigitContainer, digitStyle]}>
        <GradientText gradientColors={GRADIENT_COLOR} angle={180} style={styles.NumberGradient}>
          {digit}
        </GradientText>
        <Text style={styles.NumberGradientBorder}>{digit}</Text>
      </Reanimated.View>
    </>
  )
}

const ShuffledUpAndDeals = (props: { counter: number; showLottie: boolean }): JSX.Element | null => {
  const { counter, showLottie } = props

  return (
    <>
      <TournamentStartTextComponent onlyBackground={showLottie} />
      {showLottie ? <CustomLottieView source={Lotties.ShuffledUpDeal} style={styles.LottieStyle} autoPlay loop /> : null}
      <DigitComponent digit={counter} />
    </>
  )
}

export const BlockTournamentStart = forwardRef((_, ref: ForwardedRef<BlockTournamentStartRef>) => {
  const [counter, setCounter] = useState(0)
  const counterRef = useRef(-1)
  const [showLottie, setShowLottie] = useState(false)
  const intervalRef = useRef<Timeout | null>(null)

  const hide = (): void => {
    setShowLottie(false)
    setCounter(0)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const toggleLottie = (): void => {
    if (counterRef.current === Duration.SHAKE_THRESHOLD) {
      setShowLottie(true)
      AudioPlayer.playSound('shuffledUpDeal', true)
    }
  }

  const handleShowAnimation = (): void => {
    setCounter(counterRef.current)
    toggleLottie()

    if (counterRef.current > Duration.SHAKE_THRESHOLD) {
      setShowLottie(false)
    }

    intervalRef.current = setInterval(() => {
      if (counterRef.current <= 0) {
        hide()
        return
      }

      counterRef.current -= 1
      setCounter(counterRef.current)
      toggleLottie()
    }, Duration.INTERVAL_DELAY)
  }

  const show = (time: number): void => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    counterRef.current = time
    handleShowAnimation()
  }
  useImperativeHandle(ref, () => ({ show, hide }))

  useEffect(() => (): void => {
    intervalRef.current && clearInterval(intervalRef.current)
  }, [])

  if (counter < 1) {
    return null
  }

  return <ShuffledUpAndDeals counter={counter} showLottie={showLottie} />
})
