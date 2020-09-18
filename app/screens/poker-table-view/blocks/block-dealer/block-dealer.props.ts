import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface AnimationDealerRef {
    show: (time: number, seat: number) => void
    hide: (time: number) => void
}

export interface AnimationDealerProps {
    ref?: Ref<{AnimationDealerRef}>,
    points: PlayerPoints
    onShowAnimationStart?: () => void
    onShowAnimationEnd?: () => void
    onHideAnimationStart?: () => void
    onHideAnimationEnd?: () => void
}
