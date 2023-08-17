import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, ViewStyle } from 'react-native'
import { Device, images, animateTiming } from '@utils'
import { CustomImage, CustomLottieView, CustomTextInput } from "@components"
import { styles } from './block-winner.styles'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE, Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

import lottieWinNormal from './assets/winner-lottie.json'
import lottieWinButton from './assets/win-the-button-lottie.json'
import { getPointCoordinates } from '../../import/use-game-points-native'

export interface BlockWinnerProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  blocksNotInitialized: Animated.SharedValue<boolean>,
  style?: StyleProp<ViewStyle>
}

export interface BlockWinnerRef {
  show: (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  jump: (toSeatId: number, showImmediately?: boolean) => void
  reset: (animate?: boolean) => Promise<void>
}

export const BlockWinner = forwardRef((props: BlockWinnerProps, ref: ForwardedRef<BlockWinnerRef>) => {

  const { point, visible = false, blocksNotInitialized, duration: DURATION } = props

  const lottieRef = useRef(null)
  const glowRef = useRef(null)
  const containerRef = useRef(null)

  const visibility = useSharedValue(visible ? 1 : 0, true)
  const amountRef = useRef(null)

  const glowSource = images['image_winner_top_glow']

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftActual = point.seatShiftActual
  const seatShiftTarget = point.seatShiftTarget
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: visibility.value },
      ],
    } : {
      opacity: visibility.value,
      translateX: coords.translateX,
      translateY: coords.translateY,
      scaleX: visibility.value,
      scaleY: visibility.value,
    }
  })

  const resetSpinningState = useRef(() => {
    lottieRef?.current?.pause()
    lottieRef?.current?.reset()
  }).current

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean) => {

      // Sync with player bump animate
      const delay = DURATION.BANK_CHIPS_WIN_MERGE + DURATION.BANK_CHIPS_WIN_DISTRIBUTE

      amountRef?.current?.setNativeProps({
        text: `${amount}`,
        opacity: [0, '0', '0BB'].includes(amount) ? 0 : 1
      })

      resetSpinningState()

      lottieRef?.current?.setNativeProps({
        sourceJson: JSON.stringify(isWinTheButton ? lottieWinButton : lottieWinNormal),
        transform: [{ scale: isWinTheButton ? 0.96 : 1.25 }],
      })

      glowRef.current?.setNativeProps({
        display: isWinTheButton ? 'none' : 'flex',
        style: { position: isWinTheButton ? 'relative' : 'absolute' }
      })

      containerRef.current?.setNativeProps({
        zIndex: isWinTheButton ? Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON : Z_INDEX_BLOCKS.WINNER_IMAGE
      })

      point.seatId = seatId

      visibility.value = 0

      lottieRef?.current?.play()
      await animateTiming(visibility, 1, animate && { delay, duration: DURATION.WINNER_SHOW })
      await animateTiming(visibility, 0, { duration: DURATION.WINNER_HIDE, delay: DURATION.WINNER_PARTICLES - DURATION.WINNER_SHOW - delay })

      resetSpinningState()

    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.WINNER_HIDE })
      resetSpinningState()
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      resetSpinningState()
    },

    jump: (seatId: number, showImmediately = false) => {
      point.seatId = seatId
      if (showImmediately)
        visibility.value = 1
    },

  }))

  return (
    <Animated.View ref={containerRef} style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <CustomTextInput style={styles.Amount} ref={amountRef} editable={false} underlineColorAndroid={null}/>
      <CustomImage ref={glowRef} style={styles.Backer} resizeMode={'contain'} source={glowSource} />
      <CustomLottieView style={styles.LottieContainer} ref={lottieRef} source={undefined} loop={true} />
    </Animated.View>
  )

})

export interface BlockWinnersProps {
  ref?: Ref<BlockWinnersRef>,
  duration: DURATION_TYPE
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockWinnersRef {
  getByIndex: (winnerIndex: number) => BlockWinnerRef
  getAll: () => BlockWinnerRef[]
}

export const BlockWinners = forwardRef((props: BlockWinnersProps, ref: Ref<BlockWinnersRef>) => {

  const { points, blocksNotInitialized, duration } = props

  const winnerRefs = useRef<BlockWinnerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (winnerIndex) => winnerRefs.current[winnerIndex],
    getAll: () => winnerRefs.current,
  }))

  return (
    <>
      {points.winners.map((point, index) => (
        <BlockWinner key={`winner-${index}`} duration={duration} ref={(ref) => { winnerRefs.current[index] = ref }} point={point} blocksNotInitialized={blocksNotInitialized} />
      ))}
    </>
  )

})
