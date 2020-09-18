import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface BlockTimingRef {
    hide: () => void
    show: (time: number, seatId: number, seconds: number) => void
}

export interface BlockTimingProps {
    ref: Ref<BlockTimingRef>
    points: PlayerPoints
    onShowAnimationStart?: () => void
    onShowAnimationEnd?: () => void
}
