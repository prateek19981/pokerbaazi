import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useRef } from 'react'
import { Pressable } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { UseGamePoints } from '../../import/use-game-points'
import { Device, parseBool, SoundType } from '@utils'
import { styles } from './game-players.styles'
import { GamePoint } from '../common/common'
import { Seat, SeatButton, SeatButtonRef, SeatRef, StatusLabels, StatusLabelsRef } from './components'
import { AicPowerUp, AicPowerUpRef } from '../../../poker-table-view/blocks/block-player/components'
import { OPPONENT_POWER_UP_RESET_DELAY } from '../../../poker-table-view/blocks'
import { IAICMemberData } from '@models'

const MOVE_DURATION = 250

export interface GamePlayerProps {
  username?: string
  balance?: string
  avatar?: number
  position: GamePoint
  onPress: (seatIndex: number, lbRank: number) => void
  seatIndex: number
  blocksNotInitialized: Animated.SharedValue<boolean>
  initialCellBadgePoint: GamePoint
  play: (sound: SoundType, force?: boolean) => Promise<void>
}

export interface GamePlayerRef {
  getUsername: () => string
  setUsername: (value: string) => void
  getBalance: () => string
  setBalance: (value: string) => void
  setAvatar: (avatarId: number) => void
  getVisibility: () => boolean
  setVisibility: (value: boolean) => void
  getSeat(): SeatButtonRef
  getStatus(): StatusLabelsRef
  setPosition: (value: GamePoint, cellBadgePoint: GamePoint) => void
  updateBorder: (color?: string | null) => void
  setAICData: (aicData: IAICMemberData | undefined | null) => void
}

export interface GamePlayersProps {
  points: UseGamePoints
  onPress: (seatIndex: number, lbRank: number) => void
  blocksNotInitialized: Animated.SharedValue<boolean>
  play: (sound: SoundType, force?: boolean) => Promise<void>
}

export interface GamePlayersRef {
  getByIndex: (index: number) => GamePlayerRef
  getAll: () => GamePlayerRef[]
  reposition: () => void
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export const GamePlayer = forwardRef((props: GamePlayerProps, ref: ForwardedRef<GamePlayerRef>) => {
  const { onPress, blocksNotInitialized, position = { x: 0, y: 0 }, seatIndex = -1, initialCellBadgePoint, play } = props

  const seatRef = useRef<SeatButtonRef>(null)
  const statusRef = useRef<StatusLabelsRef>(null)
  const playerSeatRef = useRef<SeatRef>(null)
  const aicPowerUpParticlesRef = useRef<AicPowerUpRef>(null)

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)
  const positionValueRef = useRef<GamePoint>(position)

  const containerStyle = useAnimatedStyle(() => Device.isIOS || blocksNotInitialized.value
    ? {
      transform: [
        { translateX: positionX.value },
        { translateY: positionY.value },
        { scale: 0.9 }
      ]
    }
    : {
      translateX: positionX.value,
      translateY: positionY.value,
      scaleX: 0.9,
      scaleY: 0.9
    })

  const setAICData = useRef((aicData?: IAICMemberData | undefined | null): void => {
    if (!playerSeatRef.current?.getVisibility()) {
      return
    }
    playerSeatRef.current?.setIsAICMember(aicData)
    if (aicData) {
      handleAICPowerUpParticles(aicData)
    }
  }).current

  const getUsername = () => playerSeatRef.current?.getUsername?.()

  const setUsername = (value: string) => {
    playerSeatRef.current.setUsername?.(value)
  }

  const getBalance = () => playerSeatRef.current?.getBalance?.()

  const setBalance = (value: string) => {
    playerSeatRef.current?.setBalance?.(value)
  }

  const setAvatar = (avatarId: number) => {
    playerSeatRef.current?.setAvatar?.(avatarId)
  }

  const getVisibility = () => playerSeatRef.current?.getVisibility()

  const setVisibility = (value: boolean) => {
    playerSeatRef.current?.setVisibility(value)
    statusRef.current?.setVisibility(value)
    if (!value) {
      playerSeatRef.current?.setUsername('')
      playerSeatRef.current?.setBalance('')
      aicPowerUpParticlesRef.current?.setAicInfo(false, false)
      setAICData(null)
    }
  }

  const getSeat = () => seatRef.current

  const getStatus = () => statusRef.current

  const setPosition = useRef((value: GamePoint, cellBadgePoint: GamePoint) => {
    if (positionValueRef.current.x !== value.x || positionValueRef.current.y !== value.y) {
      positionValueRef.current = { x: value.x, y: value.y }
      positionX.value = withTiming(value.x, { duration: MOVE_DURATION })
      positionY.value = withTiming(value.y, { duration: MOVE_DURATION })
    }
    statusRef.current?.setCellBadgePoint(cellBadgePoint)
  }).current

  const updateBorder = (color) => {
    playerSeatRef.current?.updateBorder(color)
  }

  const handleAICPowerUpParticles = useRef((aicData: IAICMemberData): void => {
    const { showPowerUpAnimation, powerUpAnimationEnded, isTourney, isPowerActive, isOpponent } = aicData
    const showPowerActiveParticles = parseBool(
      showPowerUpAnimation &&
      !isTourney &&
      (
        (isOpponent && isPowerActive)
        || !isOpponent
      )
    )
    const isPowerUpEnded = parseBool(powerUpAnimationEnded && isPowerActive)
    aicPowerUpParticlesRef.current?.setAicInfo(showPowerActiveParticles, isPowerUpEnded)
    if (isOpponent) {
      setTimeout(() => {
        aicPowerUpParticlesRef.current?.setAicInfo(false, false)
      }, OPPONENT_POWER_UP_RESET_DELAY)
    }
  }).current

  useImperativeHandle(ref, () => ({
    getUsername,
    setUsername,
    getBalance,
    setBalance,
    setAvatar,
    getVisibility,
    setVisibility,
    getSeat,
    getStatus,
    setPosition,
    updateBorder,
    setAICData
  }))

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatIndex, 0)
  }, [onPress, seatIndex])

  return (
    <>
      <AnimatedPress testID={`game-table-ofc-block-player-${seatIndex}`} style={[styles.Container, containerStyle]} onPress={onPressHandler}>
        <AicPowerUp ref={aicPowerUpParticlesRef} />
        <SeatButton ref={seatRef} />
        <Seat ref={playerSeatRef} />
      </AnimatedPress>
      <StatusLabels ref={statusRef} style={[styles.Container, containerStyle]} initialCellBadgePoint={initialCellBadgePoint} play={play} />
    </>
  )
})

export const GamePlayers = forwardRef((props: GamePlayersProps, ref: Ref<GamePlayersRef>) => {
  const { play, points, onPress, blocksNotInitialized } = props

  const playerRefs = useRef<GamePlayerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current[index],
    getAll: () => [...playerRefs.current],
    reposition: () => {
      playerRefs.current.forEach((player, index) => {
        const [position] = points.players[index]
        const cellBadgePoint = points.cellBadgeStatus[index][0]
        player.setPosition(position, cellBadgePoint)
      })
    }
  }))

  return (
    <>
      {points.players.map((seatPoints, seatIndex) => (
        <GamePlayer position={seatPoints[0]} initialCellBadgePoint={points.cellBadgeStatus[seatIndex][0]} key={seatIndex} seatIndex={seatIndex} onPress={onPress} ref={(ref) => { playerRefs.current[seatIndex] = ref }} blocksNotInitialized={blocksNotInitialized} play={play} />
      ))}
    </>
  )
})
