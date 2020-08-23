import * as React from 'react'
import { View } from 'react-native'

import { IconCardProps } from './icon-card.props'
import { styles } from './icon-card.styles'
import { cardBack, cardDecks } from './assets/index'

const getIcon = (deck, card) => {
  const iconDeck = cardDecks[deck]
  return iconDeck[card] || cardBack.back
}

export const IconCard: React.FunctionComponent<IconCardProps> = props => {
  const { deck = 'line', card = 'AH', style } = props

  const Icon = getIcon(deck, card)

  return (
    <View {...props} style={[styles.Container, style]}>
      {Icon ? <Icon fill="black"/> : null}
    </View>
  )
}
