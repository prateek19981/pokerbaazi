import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { IconCard } from '@components'
import { styles } from './card-icon-decks.styles'

const createDeck = (deck) => {
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'A', 'J', 'K', 'Q']
  const suits = ['C', 'D', 'H', 'S']
  const result = []
  for (rank of ranks) for (suit of suits) result.push({ deck, card: (rank + suit).toUpperCase() })
  return result
}

declare const module

storiesOf('Poker Story', module).add('Card Icon Decks', () => {
  return (
    <Story>
      <UseCase text="Solid Cards Deck" style={styles.Container}>
        {createDeck('solid').map((item, index) => (
          <IconCard key={item.card} {...item} style={styles.Card}/>
        ))}
      </UseCase>
      <UseCase text="Line Cards Deck" style={styles.Container}>
        {createDeck('line').map((item, index) => (
          <IconCard key={item.card} {...item} style={styles.Card}/>
        ))}
      </UseCase>
    </Story>
  )
})
