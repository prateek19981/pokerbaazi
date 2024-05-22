import React, { ForwardedRef, forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import Reanimated, { Easing, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, View, ViewStyle } from 'react-native'
import { animateTiming, delay, Device } from '@utils'
import { CustomLottieView, CustomReanimatedFastText } from '@components'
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
  hide: () => void
  reset: () => void
  setPosition: (gamePoint: GamePoint) => void
}

interface WinnerDataInterface {
  amount: string
  isLoser: boolean
  animate: boolean
  isLottieVisible: boolean
  isAmountVisible: boolean
}

const DefaultWinnerData: WinnerDataInterface = { amount: '', isLoser: false, animate: false, isLottieVisible: false, isAmountVisible: false }

export interface WinnerAmountProps {
  blocksNotInitialized: SharedValue<boolean>
  point: GamePoint
  amount: string | number
  isLoser: boolean
  animate: boolean
  reset: () => void
}

const WinnerAmountComponent = (props: WinnerAmountProps) => {
  const {
    blocksNotInitialized,
    point,
    amount = '',
    isLoser = true,
    animate = false,
    reset
  } = props

  const visibility = useSharedValue(0, true)

  const amountStyle = useAnimatedStyle(() => {
    const translateY = interpolate(visibility.value, [0, 1], [point.y, point.y - (49 * Device.tableScale)])
    const opacity = interpolate(visibility.value, [0, 0.1, 1], [0, 1, 1])
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [
        { translateX: point.x },
        { translateY },
        { scale: 0.9 },
      ],
    } : {
      opacity,
      translateX: point.x,
      translateY,
      scaleX: 0.9,
      scaleY: 0.9,
    }
  }, [point])

  const showAmount = async () => {
    visibility.value = 0
    if (animate) {
      await animateTiming(visibility, 1, { duration: DURATION_BLOCKS.WINNER_SHOW, easing: Easing.bezier(0.25, 0.1, 0.25, 1) })
    } else {
      visibility.value = 1
      await delay(DURATION_BLOCKS.WINNER_SHOW)
    }
    await delay(DURATION_BLOCKS.WINNER_ANIMATION_DURATION)
    await animateTiming(visibility, 0, { duration: DURATION_BLOCKS.WINNER_HIDE })
    reset()
  }

  useEffect(() => {
    showAmount()
  }, [])

  return (
    <CustomReanimatedFastText style={[amountStyle, styles.AmountText, isLoser && styles.AmountTextLoser]}>{amount}</CustomReanimatedFastText>
  )
}

const WinnerAmount = memo(WinnerAmountComponent)

export interface WinnerLottieProps {
  point: GamePoint
}

const WinnerLottieComponent = (props: WinnerLottieProps) => {
  const { point } = props

  const lottieStyle = useMemo(() => {
    return {
      transform: [
        { translateX: point.x },
        { translateY: point.y - (14 * Device.tableScale) },
        { scale: 0.75 },
      ],
    }
  }, [point])

  return (
    <View style={[styles.Container, lottieStyle]} pointerEvents={'none'}>
      <CustomLottieView style={styles.LottieContainer} speed={1.2} source={Lotties.WinnerNew} autoPlay={true} loop={true} />
    </View>
  )
}

const WinnerLottie = memo(WinnerLottieComponent)

export const GameWinner = forwardRef((props: GameWinnerProps, ref: ForwardedRef<GameWinnerRef>) => {
  const { position, blocksNotInitialized } = props

  const [winnerData, setWinnerData] = useState<WinnerDataInterface>(DefaultWinnerData)
  const [point, setPoint] = useState<GamePoint>(position)

  const reset = useRef(() => {
    setWinnerData(DefaultWinnerData)
  }).current

  const show = useRef(async (animate: boolean, amount = '', isLoser = false) => {
    const isAmountVisible = amount && amount !== "0"
    const isLottieVisible = isAmountVisible && !isLoser
    setWinnerData({ amount, isLoser, animate, isAmountVisible, isLottieVisible })
  }).current

  const setPosition = useRef((gamePoint: GamePoint) => {
    setPoint(gamePoint)
  }).current

  useImperativeHandle(ref, () => ({ show, hide: reset, reset, setPosition }))

  return (
    <>
      {winnerData.isLottieVisible && winnerData.animate ? <WinnerLottie point={point} /> : null}
      {winnerData.isAmountVisible ? <WinnerAmount point={point} blocksNotInitialized={blocksNotInitialized} amount={winnerData.amount} isLoser={winnerData.isLoser} animate={winnerData.animate} reset={reset} /> : null}
    </>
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
