import { Lotties } from '@assets'
import { CustomFastText, CustomImage, CustomLottieView, CustomLottieViewRef } from '@components'
import { animateTiming, Device, images } from '@utils'
import React, { ForwardedRef, forwardRef, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Reanimated, { SharedValue, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'

import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE, Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { TimelineConstants } from '../block-splash-the-pot'
import { styles } from './block-winner.styles'
import { useStores } from '@models'

export interface BlockWinnerProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  blocksNotInitialized: SharedValue<boolean>
  style?: StyleProp<ViewStyle>
}

export interface BlockWinnerRef {
  show: (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean, isSplashPotWinner?: boolean) => Promise<void>
  hide: (animate: boolean) => void
  reset: (animate?: boolean) => void
}

export interface WinnerAmountRef {
  setAmountData: (amountData: { amount: string; isBB: boolean }) => void
}

const glowSource = images.image_winner_top_glow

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

enum LOTTIE_TYPE {
  'NORMAL' = 1,
  'BUTTON' = 2,
  'SPLASH' = 3
}

export const BlockWinner = forwardRef((props: BlockWinnerProps, ref: ForwardedRef<BlockWinnerRef>) => {

  const store = useStores()
  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

  const { point, visible = false, blocksNotInitialized, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0, true)

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const winnerAmountRef = useRef<any>(null)
  const [lottieType, setLottieType] = useState<number>(LOTTIE_TYPE.NORMAL)

  const timeoutRef = useRef<any>(undefined)

  const lottieSource = useMemo(() => {
    switch (lottieType) {
      case LOTTIE_TYPE.BUTTON:
        return Lotties.WinnerButton
      case LOTTIE_TYPE.SPLASH:
        return isSplashV2Enabled ? Lotties.SplashPotWinnerV2 : Lotties.SplashPotWinner
      default:
        return Lotties.WinnerNew
    }
  }, [lottieType])

  const lottieStyle: ViewStyle = useMemo(() => {
    switch (lottieType) {
      case LOTTIE_TYPE.BUTTON:
        return styles.LottieButton
      case LOTTIE_TYPE.SPLASH:
        return styles.LottieSplash
      default:
        return styles.LottieNormal
    }
  }, [lottieType])

  const parentContainerStyle = useMemo(() => {
    switch (lottieType) {
      case LOTTIE_TYPE.BUTTON:
        return {
          zIndex: Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON
        } as ViewStyle
      default:
        return {
          zIndex: Z_INDEX_BLOCKS.WINNER_IMAGE
        } as ViewStyle
    }
  }, [lottieType])

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    return Device.isIOS || blocksNotInitialized.value
      ? {
        opacity: visibility.value,
        transform: [
          { translateX: coords.translateX },
          { translateY: coords.translateY },
          { scale: visibility.value }
        ]
      }
      : {
        opacity: visibility.value,
        translateX: coords.translateX,
        translateY: coords.translateY,
        scaleX: visibility.value,
        scaleY: visibility.value
      }
  })

  const resetSpinningState = useRef(() => {
    lottieRef?.current?.pause()
    lottieRef?.current?.reset()
  }).current

  const show = useRef(async (animate: boolean, seatId: number, amount: string, isWinTheButton: boolean, isSplashPotWinner: boolean = false) => {
    clearTimeout(timeoutRef.current)
    if (animate) {
      if (isSplashPotWinner) {
        setLottieType(LOTTIE_TYPE.SPLASH)
      } else if (isWinTheButton) {
        setLottieType(LOTTIE_TYPE.BUTTON)
      } else {
        setLottieType(LOTTIE_TYPE.NORMAL)
      }
    }

    /** Sync with chip distribution **/
    let delay = DURATION.BANK_CHIPS_WIN_MERGE + DURATION.BANK_CHIPS_WIN_DISTRIBUTE
    if (isSplashPotWinner) {
      delay = delay + TimelineConstants.ThrowShow + TimelineConstants.ThrowTravel
    }

    const isBB = amount.includes('BB')
    amount = amount.replace('BB', '')
    if ([0, '0', '0BB'].includes(amount)) {
      amount = ''
    }

    point.seatId = seatId

    visibility.value = withTiming(0, { duration: 10 })

    winnerAmountRef.current?.setAmountData({ isBB, amount })
    if (animate) {
      resetSpinningState()
      if (isSplashPotWinner) {
        timeoutRef.current = setTimeout(() => lottieRef?.current?.play(), delay)
      } else {
        lottieRef?.current?.play()
      }
    }

    await animateTiming(visibility, 1, animate && { delay, duration: DURATION.WINNER_SHOW })
    await animateTiming(visibility, 0, { duration: DURATION.WINNER_HIDE, delay: DURATION.WINNER_PARTICLES - DURATION.WINNER_SHOW - delay })

    if (animate) {
      resetSpinningState()
    }
  }).current

  const hideReset = useRef(async (animate: boolean, duration: number) => {
    clearTimeout(timeoutRef.current)
    await animateTiming(visibility, 0, animate && { duration })
    resetSpinningState()
  }).current

  const hide = useRef((animate: boolean) => {
    hideReset(animate, DURATION.WINNER_HIDE)
  }).current

  const reset = useRef((animate: boolean = false) => {
    hideReset(animate, DURATION.RESET)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, reset }))

  useEffect(() => () => {
    clearTimeout(timeoutRef.current)
  }, [])

  return (
    <Reanimated.View style={[styles.Container, parentContainerStyle, containerStyle]} pointerEvents={'none'}>
      <WinnerAmount ref={winnerAmountRef} />
      {lottieType === LOTTIE_TYPE.NORMAL ? <CustomImage style={styles.Backer} contentFit={'contain'} source={glowSource} /> : null}
      <CustomLottieView ref={lottieRef} style={lottieStyle} source={lottieSource} loop={true} />
    </Reanimated.View>
  )

})

export interface BlockWinnersProps {
  ref?: Ref<BlockWinnersRef>
  duration: DURATION_TYPE
  points: PlayerPoints
  blocksNotInitialized: SharedValue<boolean>
}

export interface BlockWinnersRef {
  getByIndex: (winnerIndex: number) => BlockWinnerRef
  getAll: () => BlockWinnerRef[]
}

export const BlockWinners = forwardRef((props: BlockWinnersProps, ref: Ref<BlockWinnersRef>) => {

  const { points, blocksNotInitialized, duration } = props

  const winnerRefs = useRef<BlockWinnerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (winnerIndex): BlockWinnerRef => winnerRefs.current[winnerIndex],
    getAll: (): BlockWinnerRef[] => winnerRefs.current
  }))

  return (
    <>
      {points.winners.map((point, index) => (
        <BlockWinner key={`winner-${index}`} duration={duration} ref={(ref) => { if (ref) { winnerRefs.current[index] = ref } }} point={point} blocksNotInitialized={blocksNotInitialized} />
      ))}
    </>
  )

})
