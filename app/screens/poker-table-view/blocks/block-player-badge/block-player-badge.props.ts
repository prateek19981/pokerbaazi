import React, { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface UserInfo {
    seatId: number
    userName: string
    betAmount: number
    caption: string
}

export interface AnimatedPlayerBadgeRef {
    init: (time: number, userInfo: UserInfo[], isSelectedBB: boolean, bigBlind: number) => void
    show: (time: number, userInfo: UserInfo) => void
    hide: (time: number, seatId: number) => void
    clean: (time: number) => void
    status: (time: number, seatId: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
    turn: (time: number, seatId: number, turn: 'call' | 'fold' | 'raise' | 'allin' | 'extraTime' | 'disconnectTime' | 'waitingForBlind') => void
    balance: (amounts: { seatId: number, betAmount: number }[], isSelectedBB: boolean, bigBlind: number) => void
    formatBalance: (isSelectedBB: boolean, bigBlind: number) => void
}

export interface AnimationPlayerBadgeProps {
    ref: Ref<AnimatedPlayerBadgeRef>
    points: PlayerPoints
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
    onShowAnimationEnd?: () => void
}
