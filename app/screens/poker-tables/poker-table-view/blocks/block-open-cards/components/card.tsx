import React, { memo } from 'react'

import CardRiver from './card-river'
import CardTurn from './card-turn'
import CardFlop from './card-flop'

import { CardProps, CardType } from './card.props'

const componentsCards = {
  river: CardRiver,
  turn: CardTurn,
  flop: CardFlop,
}

function Card({ type = 'flop' as CardType, ...props }: CardProps) {
  const CardComponent = componentsCards[type]

  return <CardComponent type={type} {...props}/>
}

export default memo(Card)
