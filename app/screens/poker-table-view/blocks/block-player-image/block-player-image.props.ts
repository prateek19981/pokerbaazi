import React, { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'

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
    status: (time: number, seatId: number, status: 'sitOut' | 'disconnected' | 'fold' | 'waitingForBlinds') => void
}

interface Duration {
    [key: string]: number,
}

export interface BlockPlayerImageProps {
    ref: Ref<BlockPlayerImageRef>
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
}
