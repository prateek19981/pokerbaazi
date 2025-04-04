import { getImage, Lotties } from '@assets'

import {
  CustomFastText,
  CustomLottieView,
  CustomLottieViewRef,
  CustomReanimatedFastText,
  CustomReanimatedImageBackground,
  ReanimatedSlots
} from '@components'
import { config } from '@config'
import { PokerTableType, useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { colors } from '@theme'
import { addCommasToNumber, AppHaptics, AudioPlayer, customClearTimeout, Device, Logger, SoundType } from '@utils'
import React, { FC, ForwardedRef, forwardRef, Fragment, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, {
  FadeInUp,
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
  ZoomIn
} from 'react-native-reanimated'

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
export const LOTTIE_SOUND_TIMEOUT = 650

const getLottie = (isMegaSplash: boolean = false, isSplashV2Enabled: boolean = false) => {
  if (isSplashV2Enabled) {
    return isMegaSplash ? Lotties.SplashPotMegaV2 : Lotties.SplashPotNormalV2
  } else {
    return isMegaSplash ? Lotties.SplashPotMega : Lotties.SplashPotNormal
  }
}

interface ISlotsAmountViewProps {
  showMegaSplashAmount: boolean
  isSplashV2Enabled: boolean
  dropAmount: number
  handleSlotAnimationFinish: () => void
  gameBigBlind: number
}

const SlotsAmountView: FC<ISlotsAmountViewProps> = (props) => {
  const { showMegaSplashAmount, isSplashV2Enabled, dropAmount, handleSlotAnimationFinish, gameBigBlind } = props
  const Container = isSplashV2Enabled ? CustomReanimatedImageBackground : Fragment

  return (
    <Container source={getImage('mega_splash_background')} style={styles.SplashV2SlotsOverlay}>
      {showMegaSplashAmount
        ? (
          <CustomReanimatedFastText
            entering={FadeInUp.springify()}
            style={[styles.SplashLottieAmount, isSplashV2Enabled && styles.SplashV2LottieAmount]}
          >
            {`₹${addCommasToNumber(dropAmount)}`}
          </CustomReanimatedFastText>
        )
        : (
          <View style={[styles.SplashLottieSlotsAmountContainer, isSplashV2Enabled && styles.SplashV2SlotsAmountContainer]}>
            <ReanimatedSlots
              value={String(Math.floor(dropAmount / (gameBigBlind || 1)))}
              onAnimationEnd={handleSlotAnimationFinish}
              size={30 * Device.tableScale}
              minSlots={4}
              prefixChar={'S'}
            />
            <CustomFastText style={styles.AnimatedSplashBBText}>X BB</CustomFastText>
          </View>
        )}
    </Container>
  )
}

interface ISplashTimeouts {
  amountVisible: Timeout
  sound: Timeout
  slotAnimationFinish: Timeout
  splashTypeReveal: Timeout
}

const SplashThePotAnimationLottieComponent = forwardRef((props: SplashThePotAnimationLottieProps, ref: ForwardedRef<SplashThePotAnimationLottieRef>) => {
  const { table, splashData, onSplashAnimationStarted, onAnimationFinished } = props

  const { dropAmount, isMegaSplash } = splashData || {}

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const isFocused = useIsFocused()
  const store = useStores()

  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

  const [showMegaSplashAmount, setShowMegaSplashAmount] = useState<boolean>(false)
  const [isAmountVisible, setIsAmountVisible] = useState<boolean>(false)

  const timeoutRef = useRef<ISplashTimeouts>({
    amountVisible: null,
    sound: null,
    slotAnimationFinish: null,
    splashTypeReveal: null
  }).current

  const scale = useSharedValue<number>(1, true)
  const normalSplashAmount = useSharedValue<number>(0, true)

  const suitcaseAnimatedStyle = useAnimatedStyle(
    () => ({
      opacity: scale.value,
      transform: [{ scale: scale.value }]
    }),
    []
  )

  const normalSplashAmountAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(normalSplashAmount.value, [0, 1, 2], [0, 1, 1])
    const translateY = interpolate(normalSplashAmount.value, [0, 1, 2], [0, 1, 1])
    const backgroundColor = interpolateColor(
      normalSplashAmount.value,
      [0, 1, 2],
      [colors.palette.transparent, colors.palette.transparent, colors.palette.black50]
    )
    return {
      backgroundColor,
      transform: [{ scale: scale * (1.2 * LOTTIE_SCREEN_RATIO) }, { translateY: translateY * (-120 * LOTTIE_SCREEN_RATIO) }]
    }
  }, [])

  const play = useRef((sound: SoundType, force = false) => {
    try {
      if (store.PokerTables.isSoundSelected && !store.isAppMinimized && config.ENABLE_AUDIO) {
        AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Logger.error(`Cannot play sound: ${err}`, err)
    }
  }).current

  const onLottieLoaded = useCallback(() => {
    onSplashAnimationStarted()
    const animationDuration = (isMegaSplash ? 10 : 5.85) * SECOND_IN_MS
    customClearTimeout(timeoutRef.amountVisible)
    customClearTimeout(timeoutRef.sound)
    if (isMegaSplash) {
      customClearTimeout(timeoutRef.splashTypeReveal)
      timeoutRef.splashTypeReveal = setTimeout(() => {
        table.c.fireAnimationEvent('table-update-theme', { isMegaSplash: true })
      }, 5.85 * SECOND_IN_MS)
    }
    timeoutRef.amountVisible = setTimeout(() => setIsAmountVisible(true), animationDuration)
    timeoutRef.sound = setTimeout(() => {
      if (table.canVibrate && !store.isAppMinimized) {
        AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
      }
      play(isMegaSplash ? 'splashMegaLottie' : 'splashNormalLottie', true)
    }, LOTTIE_SOUND_TIMEOUT)
  }, [isMegaSplash])

  const onLottieFinished = useRef((isCancelled: boolean) => {
    if (isCancelled) return
    scale.value = withTiming(SPLASH_SHRINK, { duration: TimelineConstants.SplashShrink }, () => runOnJS(onAnimationFinished)())
  }).current

  const handleSlotAnimationFinish = useRef(() => {
    customClearTimeout(timeoutRef.slotAnimationFinish)
    timeoutRef.slotAnimationFinish = setTimeout(() => setShowMegaSplashAmount(true), SECOND_IN_MS)
  }).current

  useImperativeHandle(ref, () => ({
    reset: (): void => {
      customClearTimeout(timeoutRef.amountVisible)
      customClearTimeout(timeoutRef.sound)
      customClearTimeout(timeoutRef.slotAnimationFinish)
      scale.value = withTiming(1, { duration: 10 })
      normalSplashAmount.value = withTiming(0, { duration: 10 })
      setIsAmountVisible(false)
    }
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
      customClearTimeout(timeoutRef.amountVisible)
      customClearTimeout(timeoutRef.sound)
      customClearTimeout(timeoutRef.slotAnimationFinish)
    }
  }, [isFocused])

  useEffect(
    () => (): void => {
      AudioPlayer.stopAudio('splashMegaLottie')
      AudioPlayer.stopAudio('splashNormalLottie')
      customClearTimeout(timeoutRef.amountVisible)
      customClearTimeout(timeoutRef.sound)
      customClearTimeout(timeoutRef.slotAnimationFinish)
    },
    []
  )

  if (!dropAmount) {
    return null
  }

  return (
    <Reanimated.View style={[styles.SplashLottieContainer, suitcaseAnimatedStyle]}>
      <CustomLottieView
        ref={lottieRef}
        style={styles.SplashLottie}
        source={getLottie(isMegaSplash, isSplashV2Enabled)}
        onAnimationLoaded={onLottieLoaded}
        onAnimationFinish={onLottieFinished}
        autoPlay={true}
        loop={false}
        speed={1}
      />
      {isAmountVisible
        ? (
          isMegaSplash
            ? (
              <Reanimated.View
                entering={ZoomIn.springify()}
                style={[styles.SplashLottieAmountContainer, isSplashV2Enabled && styles.SplashV2AmountContainer]}
              >
                <SlotsAmountView
                  showMegaSplashAmount={showMegaSplashAmount}
                  dropAmount={dropAmount}
                  isSplashV2Enabled={isSplashV2Enabled}
                  handleSlotAnimationFinish={handleSlotAnimationFinish}
                  gameBigBlind={table.c?.gameState?.gameBigBlind || 1}
                />
              </Reanimated.View>
            )
            : (
              <Reanimated.View style={[styles.SplashLottieAmountNormalContainer, normalSplashAmountAnimatedStyle]}>
                <CustomFastText style={styles.SplashLottieNormalAmount}>{`+${addCommasToNumber(dropAmount)}`}</CustomFastText>
              </Reanimated.View>
            )
        )
        : null}
    </Reanimated.View>
  )
})

export const SplashThePotAnimationLottie = memo(SplashThePotAnimationLottieComponent)
