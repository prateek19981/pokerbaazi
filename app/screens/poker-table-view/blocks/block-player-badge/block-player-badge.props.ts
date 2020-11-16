import React, { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface UserInfo {
    seatId: number
    userName: string
    betAmount: number
    caption: string
}

export interface AnimatedPlayerBadgeRef {
    init: (time: number | null, userInfo: UserInfo[], isSelectedBB: boolean, bigBlind: number) => void
    show: (time: number | null, userInfo: UserInfo) => void
    hide: (time: number | null, seatId: number) => void
    clean: (time: number | null) => void
    status: (time: number | null, seatId: number, status: 'call' | 'fold' | 'raise' | 'allin' | 'sitOut' | 'extraTime' | 'disconnected' | 'WaitForBB') => void
    balance: (amounts: { seatId: number, betAmount: number }[], isSelectedBB: boolean, bigBlind: number) => void
    formatBalance: (isSelectedBB: boolean, bigBlind: number) => void
}

interface Duration {
    init: number,
    show: number,
    hide: number,
    clean: number
}


export interface AnimationPlayerBadgeProps {
    ref: Ref<AnimatedPlayerBadgeRef>
    points: PlayerPoints
    duration: Duration,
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
