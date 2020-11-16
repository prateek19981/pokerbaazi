import React, { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface UserInfo {
    seatId: number
    userName: string
    betAmount: number
    caption: string
}

export interface BlockPlayerImageRef {
    init: (time: number, userInfo: UserInfo[]) => void
    show: (time: number, userInfo: UserInfo) => void
    clean: (time: number) => void
    hide: (time: number, seatId: number) => void
    status: (time: number, seatId: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
}
interface Duration {
    init: number
    status: number,
    clean: number,
    show: number,
    hide: number
}
export interface BlockPlayerImageProps {
    ref: Ref<BlockPlayerImageRef>
    points: PlayerPoints
    duration: Duration
    onPress?: (seatId: number) => void
    onInitAnimationStart?: () => void
    onInitAnimationEnd?: () => void
    onStatusAnimationStart?: () => void
    onStatusAnimationEnd?: () => void
    onHideAnimationStart?: () => void
    onHideAnimationEnd?: () => void
    onShowAnimationStart?: () => void
    onShowAnimationEnd?: () => void
}
