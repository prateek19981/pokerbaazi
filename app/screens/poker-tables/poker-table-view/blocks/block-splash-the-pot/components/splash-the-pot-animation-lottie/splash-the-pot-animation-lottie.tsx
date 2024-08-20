import React, { ForwardedRef, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeInUp, interpolate, interpolateColor, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming, ZoomIn } from 'react-native-reanimated'
import { useIsFocused } from '@react-navigation/native'

import { CustomFastText, CustomLottieView, CustomLottieViewRef, CustomReanimatedFastText, ReanimatedSlots } from '@components'
import { addCommasToNumber, AppHaptics, AudioPlayer, Device, SoundType } from '@utils'
import { Lotties } from '@assets'
import { config } from '@config'
import { PokerTableType, useStores } from '@models'
import { ErrorHandler } from '@services'
import { colors } from '@theme'

import { TimelineConstants } from '../../'
import { ISplashData } from '../splash-animation/splash-animation.props'
import { LOTTIE_SCREEN_RATIO, styles } from './splash-the-pot-animation-lottie.styles'

export interface SplashThePotAnimationLottieRef {
  reset: () => void
}

export interface SplashThePotAnimationLottieProps {
  table: PokerTableType
  splashData: ISplashData
  onSplashAnimationStarted: () => void
  onAnimationFinished: () => void
}

export const SPLASH_POT_HEIGHT_OFFSET = 100
export const SPLASH_SHRINK = 0
export const SECOND_IN_MS = 1000

const SplashThePotAnimationLottieComponent = forwardRef((props: SplashThePotAnimationLottieProps, ref: ForwardedRef<SplashThePotAnimationLottieRef>) => {
  const { table, splashData, onSplashAnimationStarted, onAnimationFinished } = props

  const { dropAmount, isMegaSplash }  = splashData || {}

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const isFocused = useIsFocused()
  const store = useStores()

  const [showMegaSplashAmount, setShowMegaSplashAmount] = useState<boolean>(false)
  const [isAmountVisible, setIsAmountVisible] = useState<boolean>(false)

  const timeoutRef = useRef<any>({
    amountVisible: null,
    sound: null,
    slotAnimationFinish: null,
  }).current

  const scale = useSharedValue<number>(1, true)
  const normalSplashAmount = useSharedValue<number>(0, true)

  const suitcaseAnimatedStyle = useAnimatedStyle(() => ({
    opacity: scale.value,
    transform: [{ scale: scale.value }]
  }), [])

  const normalSplashAmountAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(normalSplashAmount.value, [0, 1, 2], [0, 1, 1])
    const translateY = interpolate(normalSplashAmount.value, [0, 1, 2], [0, 1, 1])
    const backgroundColor = interpolateColor(normalSplashAmount.value, [0, 1, 2], [colors.palette.transparent, colors.palette.transparent, colors.palette.black35])
    return {
      backgroundColor,
      transform: [
        { scale: scale * (1.2 * LOTTIE_SCREEN_RATIO) },
        { translateY: translateY * (-120 * LOTTIE_SCREEN_RATIO) },
      ],
    }
  }, [])

  const play = useRef((sound: SoundType, force = false) => {
    try {
      if (store.PokerTables.isSoundSelected && !store.isAppMinimized && config.ENABLE_AUDIO) {
        AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      ErrorHandler.log(`Cannot play sound: ${err}`)
    }
  }).current

  const onLottieLoaded = useCallback(() => {
    onSplashAnimationStarted()
    const animationDuration = (isMegaSplash ? 10 : 5.85) * SECOND_IN_MS
    clearTimeout(timeoutRef.amountVisible)
    clearTimeout(timeoutRef.sound)
    if (isMegaSplash) {
      clearTimeout(timeoutRef.splashTypeReveal)
      timeoutRef.splashTypeReveal = setTimeout(() => {
        table.c.fireAnimationEvent('table-update-theme', { isMegaSplash: true })
      }, 5.85 * SECOND_IN_MS)
    }
    timeoutRef.amountVisible =  setTimeout(() => setIsAmountVisible(true), animationDuration)
    timeoutRef.sound = setTimeout(() => {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
      }
      play(isMegaSplash ? 'splashMegaLottie' : 'splashNormalLottie', true)
    }, SECOND_IN_MS)
  }, [isMegaSplash])

  const onLottieFinished = useRef((isCancelled: boolean) => {
    if (isCancelled) return
    scale.value = withTiming(SPLASH_SHRINK, { duration: TimelineConstants.SplashShrink }, () => runOnJS(onAnimationFinished)())
  }).current

  const handleSlotAnimationFinish = useRef(() => {
    clearTimeout(timeoutRef.slotAnimationFinish)
    timeoutRef.slotAnimationFinish = setTimeout(() => setShowMegaSplashAmount(true), SECOND_IN_MS)
  }).current

  useImperativeHandle(ref, () => ({
    reset: () => {
      clearTimeout(timeoutRef.amountVisible)
      clearTimeout(timeoutRef.sound)
      clearTimeout(timeoutRef.slotAnimationFinish)
      scale.value = withTiming(1, { duration: 10 })
      normalSplashAmount.value = withTiming(0, { duration: 10 })
      setIsAmountVisible(false)
    },
  }))

  useEffect(() => {
    if (isAmountVisible && !isMegaSplash) {
      normalSplashAmount.value = withSpring(1, { mass: 0.637 }, () => {
        normalSplashAmount.value = withDelay(500, withTiming(2, { duration: 500 }))
      })
    }
  }, [isAmountVisible, isMegaSplash])

  useEffect(() => {
    if (!isFocused) {
      onLottieFinished(false)
    } else {
      clearTimeout(timeoutRef.amountVisible)
      clearTimeout(timeoutRef.sound)
      clearTimeout(timeoutRef.slotAnimationFinish)
    }
  }, [isFocused])

  useEffect(() => (() => {
    AudioPlayer.stopAudio('splashMegaLottie')
    AudioPlayer.stopAudio('splashNormalLottie')
    clearTimeout(timeoutRef.amountVisible)
    clearTimeout(timeoutRef.sound)
    clearTimeout(timeoutRef.slotAnimationFinish)
  }), [])

  if (!dropAmount) {
    return null
  }

  return (
    <Reanimated.View style={[styles.SplashLottieContainer, suitcaseAnimatedStyle]}>
      <CustomLottieView
        ref={lottieRef}
        style={styles.SplashLottie}
        source={isMegaSplash ? Lotties.SplashPotMega : Lotties.SplashPotNormal}
        onAnimationLoaded={onLottieLoaded}
        onAnimationFinish={onLottieFinished}
        autoPlay={true}
        loop={false}
        speed={1}
      />
      {
        isAmountVisible
          ? isMegaSplash
            ? (
              <Reanimated.View entering={ZoomIn.springify()} style={styles.SplashLottieAmountContainer}>
                {showMegaSplashAmount
                  ? <CustomReanimatedFastText entering={FadeInUp.springify()} style={styles.SplashLottieAmount}>{addCommasToNumber(dropAmount)}</CustomReanimatedFastText>
                  : (
                    <View style={styles.SplashLottieSlotsAmountContainer}>
                      <ReanimatedSlots
                        value={String(Math.floor(dropAmount / (table.c?.gameState?.gameBigBlind || 1)))}
                        onAnimationEnd={handleSlotAnimationFinish}
                        size={30 * Device.tableScale}
                        minSlots={4}
                        prefixChar={'S'}
                      />
                      <CustomFastText style={styles.AnimatedSplashBBText}>X BB</CustomFastText>
                    </View>
                  )
                }
              </Reanimated.View>
            )
            : (
              <Reanimated.View style={[styles.SplashLottieAmountNormalContainer, normalSplashAmountAnimatedStyle]}>
                <CustomFastText style={styles.SplashLottieNormalAmount}>{`+${addCommasToNumber(dropAmount)}`}</CustomFastText>
              </Reanimated.View>
            )
          : null
      }
    </Reanimated.View>
  )
})

export const SplashThePotAnimationLottie = memo(SplashThePotAnimationLottieComponent)
