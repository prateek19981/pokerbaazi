import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet } from 'react-native'
import { IconCard } from '@components'
import { solidCards, lineartCards } from './data'

declare const module

const styles = StyleSheet.create({
  Container: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  Card: {
    width: 75,
    margin: 1
  }
})

storiesOf('Poker Story', module).add('Cards', () => {
  return (
    <Story>
      <UseCase text="Solid cards" style={styles.Container}>
        {solidCards.map((item, index) => (
          <IconCard
            key={index}
            {...item}
            style={styles.Card}
          />
        ))}
      </UseCase>
      <UseCase text="Lineart cards" style={styles.Container}>
        {lineartCards.map((item, index) => (
          <IconCard
            key={index}
            {...item}
            style={styles.Card}
          />
        ))}
      </UseCase>
    </Story>
  )
})
