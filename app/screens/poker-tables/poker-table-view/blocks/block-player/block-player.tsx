import { parseBool } from '@baazi-games/js-common-utils'
import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Pressable, ViewStyle } from 'react-native'
import Animated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'

import { IAICMemberData, PokerTableType, useStores } from '@models'
import { Device } from '@utils'
import { ACTIVE_AVATAR } from '@constants'

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { SeatButton, SeatButtonRef } from './seat-buttons/seat-buttons'
import { BlockPlayerTurnsBadge, StatusLabels, StatusLabelsRef } from './status-labels/status-labels'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BountyChips, BountyChipsRef } from './bounty-chips/bounty-chips'
import { LayoutType } from '../../import/use-game-points-layout'
import { Seat, SeatRef, WinType, WinTypeRef, EvCashoutType, EvCashoutTypeRef, EvCashout, SplashSharedAmount, ISplashSharedAmountRef } from './components'

import { styles } from './block-player.styles'
import { AicPowerUp, AicPowerUpRef } from './components/aic-power-up'

export interface BlockPlayerProps {
  username?: string
  balance?: string
  avatar?: number
  point: AnimatedPoint
  seatIndex?: number
  blocksNotInitialized: SharedValue<boolean>
  onPress?: (seatIndex: number, lbRank: number) => void
  table: PokerTableType
}

export interface BlockPlayerRef {
  getUsername: () => string | undefined
  setUsername: (value: string) => void
  getBalance: () => string | undefined
  setBalance: (value: string) => void
  setAvatar: (avatarId: number, activeAvatar?: ACTIVE_AVATAR, avatarExternalImage?: string) => void
  setLbRank: (lbRank: number) => void
  getLbRank: () => number
  getVisibility: () => boolean | undefined
  setVisibility: (value: boolean, showEliminationAnimation?: boolean) => void
  flip: (animate?: boolean) => void
  getSeat(): SeatButtonRef | null
  getStatus(): StatusLabelsRef | null
  getBountyChip(): BountyChipsRef | null
  updateBorder: (color?: string | null) => void
  handStrength: (types: string[]) => void
  showCrown: (animate: boolean) => void
  hideCrown: () => void
  isCrownVisible: () => boolean
  setEvCashoutType: (type: EvCashout) => void
  setAICData: (aicData: IAICMemberData | undefined | null) => void
  showSplashWinner: () => void
  resetSplashWinner: () => void
  showSplashSharedLottie: (amount: number, isCurrentUser: boolean) => void
  showSplashSharedAmount: (amount: number) => void
  hideSplashSharedAnimation: () => void
}

export interface BlockPlayersProps {
  points: PlayerPoints
  blocksNotInitialized: SharedValue<boolean>
  onPress?: (seatIndex: number) => void
  table: PokerTableType
}

export interface BlockPlayersRef {
  getByIndex: (index: number) => BlockPlayerRef | null
  getAll: () => BlockPlayerRef[] | null[]
}

export const OPPONENT_POWER_UP_RESET_DELAY = 4000

export const SPLASH_SHOW_AMOUNT_DELAY = 2100

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export type { BlockPlayerTurnsBadge }

export const BlockPlayer = forwardRef((props: BlockPlayerProps, ref: ForwardedRef<BlockPlayerRef>) => {

  const { point, onPress, seatIndex = -1, blocksNotInitialized, table } = props
  const store = useStores()

  const seatRef = useRef<SeatButtonRef>(null)
  const statusRef = useRef<StatusLabelsRef>(null)
  const bountyChipRef = useRef<BountyChipsRef>(null)
  const splashSharedAmountRef = useRef<ISplashSharedAmountRef>(null)
  const playerSeatRef = useRef<SeatRef>(null)
  const winTypeRef = useRef<WinTypeRef>(null)
  const evCashoutTypeRef = useRef<EvCashoutTypeRef>(null)

  const aicPowerUpParticlesRef = useRef<AicPowerUpRef>(null)

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    return Device.isIOS || blocksNotInitialized.value
      ? {
        transform: [
          { translateX: coords.translateX },
          { translateY: coords.translateY + 15 * Device.tableScale }
        ]
      }
      : {
        translateX: coords.translateX,
        translateY: coords.translateY + 15 * Device.tableScale
      }
  })

  const handleAICPowerUpParticles = useRef((aicData: IAICMemberData): void => {
    const { showPowerUpAnimation, powerUpAnimationEnded, isPowerActive, isOpponent } = aicData
    const isPowerUpEnded = parseBool(powerUpAnimationEnded && isPowerActive)
    aicPowerUpParticlesRef.current?.setAicInfo(showPowerUpAnimation ?? false, isPowerUpEnded)
    if (isOpponent) {
      setTimeout(() => {
        aicPowerUpParticlesRef.current?.setAicInfo(false, false)
      }, OPPONENT_POWER_UP_RESET_DELAY)
    }
  }).current

  const setAICData = useRef((aicData?: IAICMemberData | null): void => {
    if (!playerSeatRef.current?.getVisibility()) {
      return
    }
    playerSeatRef.current?.setIsAICMember(aicData)
    if (aicData && (!aicData.isTourney || (aicData.isTourney && !aicData.isOpponent))) {
      handleAICPowerUpParticles(aicData)
    }
  }).current

  const onSharedLottieFinish = useRef((amount: number): void => {
    table?.c?.fireAnimationEvent('table-show-shared-splash-amount', { amount })
  }).current

  const showSplashSharedAnimation = useRef((amount: number, isCurrentUser: boolean): void => {
    splashSharedAmountRef.current?.show(amount, isCurrentUser)
  }).current

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getUsername: (): string | undefined => playerSeatRef.current?.getUsername(),

    setUsername: (value: string): void => {
      playerSeatRef.current?.setUsername(value)
    },

    getBalance: (): string | undefined => playerSeatRef.current?.getBalance(),

    setBalance: (value: string): void => {
      playerSeatRef.current?.setBalance(value)
    },

    setAvatar: (avatarId: number, activeAvatar?: ACTIVE_AVATAR, avatarExternalImage?: string): void => {
      playerSeatRef.current?.setAvatar(avatarId, activeAvatar, avatarExternalImage)
    },

    setLbRank: (lbRank: number): void => {
      playerSeatRef.current?.setLbRank(lbRank)
      statusRef.current?.setLbRank(lbRank)
    },

    getLbRank: (): number => playerSeatRef.current?.getLbRank() || 0,

    getVisibility: (): boolean | undefined => playerSeatRef.current?.getVisibility(),

    setVisibility: (value: boolean, showEliminationAnimation = false): void => {
      playerSeatRef.current?.setVisibility(value, showEliminationAnimation)
      statusRef.current?.setVisibility(value)
      if (!value) {
        bountyChipRef.current?.hide()
        playerSeatRef.current?.setLbRank(0)
        statusRef.current?.setLbRank(0)
        playerSeatRef.current?.hideCrown()
        aicPowerUpParticlesRef.current?.setAicInfo(false, false)
        setAICData(null)
      }
    },

    flip: (): void => {
      playerSeatRef.current?.flip()
    },

    updateBorder: (color): void => {
      playerSeatRef.current?.updateBorder(color)
    },

    handStrength: (types: string[]): void => {
      winTypeRef.current?.handStrength(types)
    },

    getSeat: (): SeatButtonRef | null => seatRef.current,

    getStatus: (): StatusLabelsRef | null => statusRef.current,

    showCrown: (animate: boolean): void => {
      playerSeatRef.current?.showCrown(animate)
    },
    hideCrown: (): void => {
      playerSeatRef.current?.hideCrown()
    },
    isCrownVisible: (): boolean => playerSeatRef.current?.isCrownVisible() ?? false,

    getBountyChip: (): BountyChipsRef | null => bountyChipRef.current,

    setEvCashoutType: (type: EvCashout): void => {
      evCashoutTypeRef.current?.showEvCashoutType(type)
    },

    setAICData,

    showSplashWinner: (): void => {
      playerSeatRef.current?.showSplashWinner()
    },

    resetSplashWinner: (): void => {
      playerSeatRef.current?.resetSplashWinner()
    },

    showSplashSharedLottie: showSplashSharedAnimation,

    showSplashSharedAmount: (amount: number): void => {
      splashSharedAmountRef.current?.show(amount, false)
    },

    hideSplashSharedAnimation: (): void => {
      splashSharedAmountRef.current?.hide()
    }

  }))

  const onPressHandler = useCallback(() => {
    const lbRank = playerSeatRef.current?.getLbRank() || 0
    onPress && onPress(seatIndex, lbRank)
  }, [onPress, seatIndex])

  return (
    <>
      <AnimatedPress testID={`game-table-block-player-${seatIndex}`} style={[styles.Container, containerStyle]} onPress={onPressHandler} onLongPress={store.PokerTables.formatBalance} hitSlop={styles.HitSlop} >
        <AicPowerUp ref={aicPowerUpParticlesRef} />
        <SeatButton ref={seatRef} />
        <WinType ref={winTypeRef} />
        <SplashSharedAmount ref={splashSharedAmountRef} onLottieFinish={onSharedLottieFinish} table={table} />
        <Seat ref={playerSeatRef} />
        <EvCashoutType ref={evCashoutTypeRef} />
      </AnimatedPress>
      <StatusLabels ref={statusRef} style={[styles.Container, containerStyle]}>
        <BountyChips key={seatIndex} ref={bountyChipRef} />
      </StatusLabels>
    </>
  )

})

export interface BlockPlayerPlaceholderRef {
  setUsername: (value: string) => void
  setBalance: (value: string) => void
  setAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage?: string) => void
  setVisibility: (value: boolean, showEliminationAnimation?: boolean) => void
}

export interface BlockPlayerPlaceholderProps {
  points: PlayerPoints
}
export const BlockPlayerPlaceholder = forwardRef((props: BlockPlayerPlaceholderProps, ref: ForwardedRef<BlockPlayerPlaceholderRef>) => {

  const { points } = props

  const playerSeatRef = useRef<SeatRef>(null)

  const containerStyle = useMemo(() => {
    const pointsConfig = points.tableConfig[LayoutType.Seat]
    const point = pointsConfig.points[0]

    return ({
      position: 'relative',
      display: 'none',
      zIndex: 0,
      transform: [
        { translateX: point.x },
        { translateY: point.y + 15 * Device.tableScale }
      ]
    }) as ViewStyle
  }, [points.tableConfig])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    setUsername: (value: string): void => {
      playerSeatRef.current?.setUsername(value)
    },

    setBalance: (value: string): void => {
      playerSeatRef.current?.setBalance(value)
    },

    setAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string = ''): void => {
      playerSeatRef.current?.setAvatar(avatarId, activeAvatar, avatarExternalImage)
    },

    setVisibility: (value: boolean, showEliminationAnimation = false): void => {
      playerSeatRef.current?.setVisibility(value, showEliminationAnimation)
    }

  }))

  return (
    <Seat ref={playerSeatRef} containerStyle={containerStyle} testID={'game-table-block-player-placeholder'} />
  )

})

export const BlockPlayers = forwardRef((props: BlockPlayersProps, ref: Ref<BlockPlayersRef>) => {
  const { points, blocksNotInitialized, onPress, table } = props

  const playerRefs = useRef<BlockPlayerRef[] | null[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index): BlockPlayerRef | null => playerRefs.current[index],
    getAll: (): BlockPlayerRef[] | null[] => playerRefs.current
  }))

  return (<>
    {points.seats?.map((point, seatIndex) => <BlockPlayer key={seatIndex} table={table} point={point} seatIndex={seatIndex} onPress={onPress} blocksNotInitialized={blocksNotInitialized} ref={(playerRef) => { playerRefs.current[seatIndex] = playerRef }} />)}
  </>)
})
