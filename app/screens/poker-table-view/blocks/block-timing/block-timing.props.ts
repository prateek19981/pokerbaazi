import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface BlockTimingRef {
    hide: () => void
    show: (time: number, seatId: number, seconds: number) => void
}
interface Duration {
    [key: string]: number,
}

export interface BlockTimingProps {
    ref: Ref<BlockTimingRef>
    points: PlayerPoints
    duration: Duration
    onShowAnimationStart?: () => void
    onShowAnimationEnd?: () => void
}
