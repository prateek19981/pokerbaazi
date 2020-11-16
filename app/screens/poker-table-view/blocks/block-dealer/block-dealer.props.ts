import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface AnimationDealerRef {
    show: (time: number, seat: number) => void
    hide: (time: number) => void
}
interface Duration {
    show: number,
    hide: number
}
export interface AnimationDealerProps {
    ref?: Ref<{AnimationDealerRef}>,
    points: PlayerPoints
    duration: Duration
    onShowAnimationStart?: () => void
    onShowAnimationEnd?: () => void
    onHideAnimationStart?: () => void
    onHideAnimationEnd?: () => void
}
