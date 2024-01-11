import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, ViewStyle } from 'react-native'
import { animateTiming, Device, images } from '@utils'
import { CustomFastText, CustomImage, CustomLottieView } from '@components'
import { styles } from './block-winner.styles'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE, Z_INDEX_BLOCKS } from '../../poker-table-view.config'

import lottieWinNormal from './assets/winner-lottie.json'
import lottieWinButton from './assets/win-the-button-lottie.json'
import { getPointCoordinates } from '../../import/use-game-points-native'

export interface BlockWinnerProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  blocksNotInitialized: Reanimated.SharedValue<boolean>,
  style?: StyleProp<ViewStyle>
}

export interface BlockWinnerRef {
  show: (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

export interface WinnerAmountRef {
  setAmountData: (amountData: { amount: string, isBB: boolean }) => void
}

const glowSource = images['image_winner_top_glow']

const WinnerAmount = forwardRef((_, ref: Ref<WinnerAmountRef>) => {
  const [amountData, setAmountData] = useState({
    amount: '',
    isBB: false
  })

  useImperativeHandle(ref, () => ({ setAmountData }))

  return (
    <CustomFastText style={styles.Amount}>
      {amountData.amount}{amountData.amount && amountData.isBB ? <CustomFastText style={[styles.Amount, styles.AmountBB]}>BB</CustomFastText> : null}
    </CustomFastText>
  )
})

export const BlockWinner = forwardRef((props: BlockWinnerProps, ref: ForwardedRef<BlockWinnerRef>) => {

  const { point, visible = false, blocksNotInitialized, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0, true)

  const lottieRef = useRef<CustomLottieView>(null)
  const winnerAmountRef = useRef<any>(null)
  const [isButton, setIsButton] = useState(false)

  const lottieSource = useMemo(() => {
    return isButton ? lottieWinButton : lottieWinNormal
  }, [isButton])

  const lottieStyle = useMemo(() => {
    return {
      transform: [{ scale: isButton ? 0.96 : 1.1 }]
    } as ViewStyle
  }, [isButton])

  const parentContainerStyle = useMemo(() => {
    return {
      zIndex: isButton ? Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON : Z_INDEX_BLOCKS.WINNER_IMAGE
    } as ViewStyle
  }, [isButton])

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftTimeline).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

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

  const show = useCallback(async (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean) => {

    if (isButton !== isWinTheButton) {
      setIsButton(isWinTheButton)
    }

    // Sync with chip distribution
    const delay = DURATION.BANK_CHIPS_WIN_MERGE + DURATION.BANK_CHIPS_WIN_DISTRIBUTE

    const isBB = amount.includes('BB')
    amount = amount.replace('BB', '')
    if ([0, '0', '0BB'].includes(amount)) {
      amount = ''
    }

    resetSpinningState()

    point.seatId = seatId

    visibility.value = 0

    winnerAmountRef.current?.setAmountData({ isBB, amount })
    lottieRef?.current?.play()
    await animateTiming(visibility, 1, animate && { delay, duration: DURATION.WINNER_SHOW })
    await animateTiming(visibility, 0, { duration: DURATION.WINNER_HIDE, delay: DURATION.WINNER_PARTICLES - DURATION.WINNER_SHOW - delay })

    resetSpinningState()
  }, [isButton, lottieSource])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show,

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.WINNER_HIDE })
      resetSpinningState()
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      resetSpinningState()
    },

  }))

  return (
    <Reanimated.View style={[styles.Container, parentContainerStyle, containerStyle]} pointerEvents={'none'}>
      <WinnerAmount ref={winnerAmountRef} />
      {!isButton ? <CustomImage style={styles.Backer} resizeMode={'contain'} source={glowSource} /> : null}
      <CustomLottieView ref={lottieRef} style={[styles.LottieContainer, lottieStyle]} source={lottieSource} loop={true} />
    </Reanimated.View>
  )

})

export interface BlockWinnersProps {
  ref?: Ref<BlockWinnersRef>,
  duration: DURATION_TYPE
  points: PlayerPoints
  blocksNotInitialized: Reanimated.SharedValue<boolean>,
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
