import { Ref } from 'react'
interface Point{
    x: number
    y: number
}
export interface OpenCardsRef{
    open: (time: number|null, cards: string[], frontDeckType: string, backDeckType: string, isRITRound: boolean, roundName: string) => void
    highlight: (time: number|null, cards: string[], secondTime: boolean) => void
    reset: (time?: number|null) => void
}

interface Duration {
    [key: string]: number,
}

export interface OpenCardsProps {
    ref: Ref<OpenCardsRef>
    duration: Duration
    onAnimationStart?: () => void
    onAnimationEnd?: () => void
    onHighlightAnimationStart?: () => void
    onHighlightAnimationEnd?: () => void
    pointInitial?: Point
    pointOpened?: Point
    marginX?: number
    cardsTemplate?: string[]
}
