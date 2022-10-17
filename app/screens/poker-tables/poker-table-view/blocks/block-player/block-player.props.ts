import { Ref } from 'react'
import { Animated, TextInput, View } from 'react-native'

import { CustomImageRef } from '@components'

import { PlayerPoints } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'

export interface UserInfo {
    seatId: number
    userName: string
    betAmount: number
    caption: string
}

export interface BlockPlayerRef {
    init: (time: number, userInfo: UserInfo[], userNotes, clear: boolean, showEmpty: boolean) => void
    show: (time: number, userInfo: UserInfo, userNotes, showEmpty: boolean) => void
    clean: (arg1: boolean, arg2: boolean, arg3: boolean) => void
    hide: (time: number, seatId: number, showEmpty: boolean) => void
    status: (time: number, seatId: number, status: 'sitOut' | 'disconnected' | 'fold' | 'waitingForBlinds', showEmpty: boolean) => void
}

interface Duration {
    [key: string]: number,
}

export interface PlayerProps {
  seatId: number
  onPress: (seatId: number) => void
  visible: Animated.Value
  blockOpacity: Animated.Value,
  point: {
    x: Animated.Value
    y: Animated.Value
  },
  statusName: {
    label: string,
    type: string // 'action' | 'otherAction',
    value: Animated.Value
  },
  status: {
    isFade: Animated.Value,
    seatStatusImage: Animated.Value,
    userStatusImage: Animated.Value,
    statusType: string // 'seatStatusImage' | 'userStatusImage',
    statusName: string,
    action: {
      value: Animated.Value,
      viewRef: { current: View | null },
      inputRef: { current: TextInput | null }
      },
    otherAction: {
      value: Animated.Value,
      viewRef: { current: View | null },
      inputRef: { current: TextInput | null }
      }
  }
  playerRef: {
    avatarRef: { current: null },
    userStatusImageRef: { current: CustomImageRef | null },
    seatStatusImageRef: { current: CustomImageRef | null },
    nameRef: { current: TextInput | null },
    balanceRef: { current: TextInput | null },
    containerRef: { current: View | null },
    noteIndicatorRef: { current: View | null },
    blackoutRef: { current: View | null }
    fireRimRef: { current: CustomImageRef | null }
  }
  isZoom: boolean
  onLongPressHandler: () => void
}

export interface BlockPlayerProps {
    ref: Ref<BlockPlayerRef>
    points: PlayerPoints
    duration: Duration
    blocksCommonValues?: BlocksCommonValues,
    onPress?: (seatId: number) => void
    onInitAnimationStart?: () => void
    onInitAnimationEnd?: () => void
    onStatusAnimationStart?: () => void
    onStatusAnimationEnd?: () => void
    onHideAnimationStart?: () => void
    onHideAnimationEnd?: () => void
    onShowAnimationStart?: () => void
    onShowAnimationEnd?: () => void
    isZoom: boolean
}
