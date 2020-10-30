import { Ref } from 'react'
interface Point{
    x: number
    y: number
}
export interface OpenCardsRef{
    open: (time: number, cards: string[]) => void
    highlight: (time: number, cards: string[]) => void
    reset: (time?: number) => void
}

export interface OpenCardsProps {
    ref: Ref<OpenCardsRef>
    onAnimationStart?: () => void
    onAnimationEnd?: () => void
    onHighlightAnimationStart?: () => void
    onHighlightAnimationEnd?: () => void
    pointInitial?: Point
    pointOpened?: Point
    marginX?: number
    cardsTemplate?: string[]
}
