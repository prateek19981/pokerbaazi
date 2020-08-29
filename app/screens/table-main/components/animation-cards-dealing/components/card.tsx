import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { styles } from './card.styles'
import { IconCard } from '@components'

interface CardDealProps {
  ref?: Ref<{ startCardsDealing: any, startOpenCards: any, resetCardsDealing: any }>
  // userPosition?: { x: number, y: number }
  // delay?: number
  // cardShift?: number
  // cardScale?: number
  // isCurrentPlayer?: boolean
  // cardFace?: string
  // userOpenedCards?: Array<string>
}

export const CardDeal: React.FunctionComponent<CardDealProps> = memo(
  forwardRef((props, ref) => {
    return (
      <IconCard card={'BK'}/>
    )
  }),
)
