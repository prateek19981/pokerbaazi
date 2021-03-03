import React, { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
import { PokerTableUserNoteModel } from '../../../poker-table-main/poker-table-main-state.props'
import { BlocksCommonValues } from '../../import/use-game-blocks'

export interface UserInfo {
  seatId: number
  userName: string
  betAmount: number
  caption: string
}

export interface AnimatedPlayerBadgeRef {
  init: (time: number | null, userInfo: UserInfo[], userNotes: PokerTableUserNoteModel[], isSelectedBB: boolean, bigBlind: number) => void
  show: (time: number | null, userInfo: UserInfo, userNotes: PokerTableUserNoteModel[], isSelectedBB: boolean, bigBlind: number) => void
  hide: (time: number | null, seatId: number) => void
  clean: () => void
  status: (time: number | null, seatId: number, status: 'call' | 'fold' | 'raise' | 'allin' | 'sitOut' | 'extraTime' | 'disconnectedTime'| 'disconnected' | 'waitingForBlinds') => void
  balance: (amounts: { seatId: number, betAmount: number }[], isSelectedBB: boolean, bigBlind: number) => void
}

interface Duration {
  [key: string]: number,
}

export interface AnimationPlayerBadgeProps {
  ref: Ref<AnimatedPlayerBadgeRef>
  points: PlayerPoints
  duration: Duration
  blocksCommonValues?: BlocksCommonValues
  onPress?: (seatId: number) => void
  onInitAnimationStart?: () => void
  onInitAnimationEnd?: () => void
  onTurnAnimationStart?: () => void
  onTurnAnimationEnd?: () => void
  onStatusAnimationStart?: () => void
  onStatusAnimationEnd?: () => void
  onHideAnimationStart?: () => void
  onHideAnimationEnd?: () => void
  onShowAnimationStart?: () => void
  onShowAnimationEnd?: () => void,
}
