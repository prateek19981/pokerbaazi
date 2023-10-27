import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Pressable, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { useStores } from '@models'
import { Device, TOGGLE } from '@utils'

import { styles } from './block-player.styles'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { SeatButton, SeatButtonRef } from './seat-buttons/seat-buttons'
import { BlockPlayerTurnsBadge, StatusLabels, StatusLabelsRef } from './status-labels/status-labels'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BountyChips, BountyChipsRef } from './bounty-chips/bounty-chips'
import { LayoutType } from '../../import/use-game-points-layout'
import { Seat, SeatRef, WinType, WinTypeRef } from './components'

export interface BlockPlayerProps {
  username?: string
  balance?: string
  avatar?: number
  point: AnimatedPoint
  seatIndex?: number
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayerRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  getAvatar?: () => number
  setAvatar?: (avatarId: number) => void
  getVisibility?: () => boolean
  setVisibility?: (animate: boolean, value: boolean) => Promise<void>
  flip: (animate?: boolean) => Promise<void>
  getSeat(): SeatButtonRef,
  getStatus(): StatusLabelsRef
  getBountyChip(): BountyChipsRef
  updateBorder: (color?: string) => void
  handStrength: (animate: boolean, types: string[]) => void
  showAllInTriangle: (animate: boolean) => Promise<void>
  hideAllInTriangle: (animate: boolean) => Promise<void>
  resetAllInTriangle: (animate?: boolean) => Promise<void>
}

export interface BlockPlayersProps {
  points: PlayerPoints
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayersRef {
  getByIndex: (index: number) => BlockPlayerRef
  getAll: () => BlockPlayerRef[]
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export { BlockPlayerTurnsBadge }

export const BlockPlayer = forwardRef((props: BlockPlayerProps, ref: ForwardedRef<BlockPlayerRef>) => {

  const { point, onPress, seatIndex = -1, duration: DURATION, blocksNotInitialized } = props
  const store = useStores()

  const seatRef = useRef<SeatButtonRef>(null)
  const statusRef = useRef<StatusLabelsRef>(null)
  const bountyChipRef = useRef<BountyChipsRef>(null)

  const playerSeatRef = useRef<SeatRef>(null)
  const winTypeRef = useRef<WinTypeRef>(null)
  // const allInTriangleRef = useRef<AllInTriangleRef>(null)

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY + 15 * Device.tableScale },
      ],
    } : {
      translateX: coords.translateX,
      translateY: coords.translateY + 15 * Device.tableScale,
    }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getUsername: () => {
      return playerSeatRef.current?.getUsername()
    },

    setUsername: (value: string) => {
      playerSeatRef.current.setUsername(value)
    },

    getBalance: () => {
      return playerSeatRef.current?.getBalance()
    },

    setBalance: (value: string) => {
      playerSeatRef.current?.setBalance(value)
    },

    getAvatar: () => {
      return playerSeatRef.current?.getAvatar()
    },

    setAvatar: (avatarId: number) => {
      playerSeatRef.current?.setAvatar(avatarId)
    },

    getVisibility: () => {
      return playerSeatRef.current?.getVisibility()
    },

    setVisibility: async (animate, value: boolean | typeof TOGGLE) => {
      playerSeatRef.current?.setVisibility(value)
    },

    flip: async (animate = true): Promise<void> => {
      await playerSeatRef.current?.flip(animate)
    },

    updateBorder: (color?: string) => {
      playerSeatRef.current?.updateBorder(color)
    },

    handStrength: async (animate, types: []) => {
      await winTypeRef.current?.handStrength(animate, types)
    },

    getSeat: () => seatRef.current,

    getStatus: () => statusRef.current,

    getBountyChip: () => bountyChipRef.current,

    showAllInTriangle: async (animate = true) => {
      // await allInTriangleRef.current?.show(animate)
    },

    hideAllInTriangle: async (animate = true) => {
      // await allInTriangleRef.current?.hide(animate)
    },

    resetAllInTriangle: async (animate = true) => {
      // await allInTriangleRef.current?.reset(animate)
    },

  }))

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatIndex)
  }, [onPress, seatIndex])

  return (
    <>
      <AnimatedPress testID={`game-table-block-player-${seatIndex}`} style={[styles.Container, containerStyle]} onPress={onPressHandler} onLongPress={store.PokerTables.formatBalance}>
        <SeatButton duration={DURATION} ref={seatRef} blocksNotInitialized={blocksNotInitialized} />
        <WinType ref={winTypeRef} blocksNotInitialized={blocksNotInitialized} />
        <Seat ref={playerSeatRef} />
        {/* <AllInTriangle ref={allInTriangleRef} blocksNotInitialized={blocksNotInitialized} point={point} /> */}
      </AnimatedPress>
      <StatusLabels ref={statusRef} style={[styles.Container, containerStyle]} duration={DURATION} blocksNotInitialized={blocksNotInitialized}>
        <BountyChips key={seatIndex} duration={DURATION} ref={bountyChipRef} blocksNotInitialized={blocksNotInitialized}/>
      </StatusLabels>
    </>
  )

})

export interface BlockPlayerPlaceholderRef {
  setUsername?: (value: string) => void
  setBalance?: (value: string) => void
  setAvatar?: (avatarId: number) => void
  setVisibility?: (value: boolean) => void
}

export interface BlockPlayerPlaceholderProps {
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>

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
  }, [])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    setUsername: (value: string) => {
      playerSeatRef.current?.setUsername(value)
    },

    setBalance: (value: string) => {
      playerSeatRef.current?.setBalance(value)
    },

    setAvatar: (avatarId: number) => {
      playerSeatRef.current?.setAvatar(avatarId)
    },

    setVisibility: (value:boolean) => {
      playerSeatRef.current?.setVisibility(value)
    },

  }))

  return (
    <Seat ref={playerSeatRef} containerStyle={containerStyle} testID={'game-table-block-player-placeholder'} />
  )

})

export const BlockPlayers = forwardRef((props: BlockPlayersProps, ref: Ref<BlockPlayersRef>) => {
  const { points, duration, blocksNotInitialized, onPress } = props

  const playerRefs = useRef<BlockPlayerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current[index],
    getAll: () => playerRefs.current,
  }))

  return (<>
    {points.seats?.map((point, seatIndex) => <BlockPlayer key={seatIndex} point={point} seatIndex={seatIndex} duration={duration} onPress={onPress} blocksNotInitialized={blocksNotInitialized} ref={(ref) => { playerRefs.current[seatIndex] = ref }} />)}
  </>)
})
