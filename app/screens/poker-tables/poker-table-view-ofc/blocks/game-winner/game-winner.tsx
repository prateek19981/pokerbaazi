import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, ViewStyle } from 'react-native'
import { animateTiming, Device, images } from '@utils'
import { CustomFastText, CustomImage, CustomLottieView } from '@components'
import { styles } from './game-winner.styles'
import { UseGamePoints } from '../../import/use-game-points'

import { Lotties } from '@assets'
import { GamePoint } from '../common/common'
import { DURATION_BLOCKS } from '../../poker-table-view-ofc.config'

export interface GameWinnerProps {
  position: GamePoint
  blocksNotInitialized: Reanimated.SharedValue<boolean>
  style?: StyleProp<ViewStyle>
}

export interface GameWinnerRef {
  show: (animate: boolean, amount: string, isLoser: boolean) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
  setPosition: (pos: GamePoint) => void
}

interface AmountDataInterface {
  amount: string
  isLoser: boolean
}

const DefaultAmountData: AmountDataInterface = { amount: '', isLoser: false }

export interface WinnerAmountRef {
  setAmountData: (data: AmountDataInterface) => void
}

export interface WinnerAmountProps {

}

const glowSource = images['image_winner_top_glow']

const WinnerAmount = forwardRef((props: WinnerAmountProps, ref: Ref<WinnerAmountRef>) => {
  const [amountData, setAmountData] = useState<AmountDataInterface>(DefaultAmountData)

  useImperativeHandle(ref, () => ({ setAmountData }))

  if (!amountData.amount || amountData.amount === "0") return null

  return (
    <CustomFastText style={[styles.AmountText, amountData.isLoser && styles.AmountTextLoser]}>{amountData.amount}</CustomFastText>
  )
})

export interface WinnerLottieRef {
  setIsVisible: (visible: boolean) => void
}

export interface WinnerLottieProps {
}

const WinnerLottie = forwardRef((props: WinnerLottieProps, ref: Ref<WinnerLottieRef>) => {
  const [isVisible, setIsVisible] = useState(false)
  useImperativeHandle(ref, () => ({ setIsVisible }))

  if (!isVisible) return null

  return (
    <>
      <CustomImage style={styles.Backer} resizeMode={'contain'} source={glowSource} />
      <CustomLottieView style={styles.LottieContainer} source={Lotties.Winner} autoPlay={true} loop={true} />
    </>
  )
})

export const GameWinner = forwardRef((props: GameWinnerProps, ref: ForwardedRef<GameWinnerRef>) => {
  const { position, blocksNotInitialized } = props

  const visibility = useSharedValue(0, true)

  const winnerAmountRef = useRef<WinnerAmountRef>(null)
  const winnerLottieRef = useRef<WinnerLottieRef>(null)

  const [point, setPoint] = useState<GamePoint>(position)

  const containerStyle = useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { translateX: point.x },
        { translateY: point.y - (14 * Device.tableScale) },
        { scale: visibility.value * 0.9 },
      ],
    } : {
      opacity: visibility.value,
      translateX: point.x,
      translateY: point.y - (14 * Device.tableScale),
      scaleX: visibility.value * 0.9,
      scaleY: visibility.value * 0.9,
    }
  }, [point])

  const resetWinnerLottie = useRef(() => {
    winnerLottieRef.current?.setIsVisible(false)
  }).current

  const show = useRef(async (animate: boolean, amount = '', isLoser = false) => {
    // Any amount greater than zero will be considered as winning amount
    const isWinningAmount = +amount > 0
    visibility.value = 0

    resetWinnerLottie()

    winnerAmountRef.current?.setAmountData({ amount, isLoser })
    if (isWinningAmount) {
      winnerLottieRef.current?.setIsVisible(true)
    }
    await animateTiming(visibility, 1, animate && { duration: DURATION_BLOCKS.WINNER_SHOW })
    await animateTiming(visibility, 0, { duration: DURATION_BLOCKS.WINNER_HIDE, delay: DURATION_BLOCKS.WINNER_ANIMATION_DURATION - DURATION_BLOCKS.WINNER_SHOW })
    resetWinnerLottie()
    winnerAmountRef.current?.setAmountData(DefaultAmountData)
  }).current

  const hideReset = useRef(async (animate: boolean, duration: number) => {
    await animateTiming(visibility, 0, animate && { duration })
    resetWinnerLottie()
    winnerAmountRef.current?.setAmountData(DefaultAmountData)
  }).current

  const hide = useRef(async (animate: boolean) => {
    hideReset(animate, DURATION_BLOCKS.WINNER_HIDE)
  }).current

  const reset = useRef(async (animate: boolean) => {
    hideReset(animate, DURATION_BLOCKS.RESET)
  }).current

  const setPosition = useRef((pos: GamePoint) => {
    setPoint(pos)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, reset, setPosition }))

  return (
    <Reanimated.View style={[styles.Container, containerStyle]} pointerEvents={'none'}>
      <WinnerLottie ref={winnerLottieRef} />
      <WinnerAmount ref={winnerAmountRef} />
    </Reanimated.View>
  )
})

export interface GameWinnersProps {
  ref?: Ref<GameWinnersRef>
  points: UseGamePoints
  blocksNotInitialized: Reanimated.SharedValue<boolean>
}

export interface GameWinnersRef {
  getByIndex: (winnerIndex: number) => GameWinnerRef
  getAll: () => GameWinnerRef[]
  reposition: () => void
}

export const GameWinners = forwardRef((props: GameWinnersProps, ref: Ref<GameWinnersRef>) => {
  const { points, blocksNotInitialized } = props

  const winnerRefs = useRef<GameWinnerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (winnerIndex) => winnerRefs.current[winnerIndex],
    getAll: () => winnerRefs.current,
    reposition: () => {
      winnerRefs.current.forEach((winning, index) => {
        const [position] = points.players[index]
        winning.setPosition(position)
      })
    },
  }))

  return (
    <>
      {points.players.map((seatPoints, seatIndex) => (
        <GameWinner
          position={seatPoints[0]}
          key={seatIndex}
          ref={(ref) => {
            winnerRefs.current[seatIndex] = ref
          }}
          blocksNotInitialized={blocksNotInitialized}
        />
      ))}
    </>
  )
})
