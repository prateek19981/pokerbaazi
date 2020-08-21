import * as React from 'react'
import { useState, useRef, forwardRef, Ref, memo, useMemo, useImperativeHandle } from 'react'
import { storiesOf } from '@storybook/react-native'
import { UseCase } from '../../../views'
import { Button } from 'react-native-elements'
import Card from './components/card'
import { CardReveal } from './card-reveal'
import { CardType } from './components/card.props'
import { translateZ } from './components/animated'
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native'

declare const module

const styles = StyleSheet.create({
  button: {
    margin: 5,
  } as ViewStyle,
})

const cardsArr = [
  { value: 'ACE', suit: 'CLUBS' },
  { value: 'ACE', suit: 'CLUBS' },
  { value: 'ACE', suit: 'CLUBS' },
  // null,
  // null,
  { value: 'ACE', suit: 'CLUBS' },
  { value: 'ACE', suit: 'CLUBS' },
]

export const RederContent: React.FunctionComponent = () => {
  let cardsBetRef = useRef(null).current

  return (
    <>
      <CardReveal
        ref={ref => (cardsBetRef = ref)} />
      <>
        <UseCase>
          <Button
            title="Reveal cards"
            onPress={() => cardsBetRef.revealCards(cardsArr)}
            containerStyle={styles.button}
          />
          <Button
            title="Reset animation"
            onPress={() => cardsBetRef.reset()}
            containerStyle={styles.button}
          />
        </UseCase>
      </>

    </>
  )
}

storiesOf('Cards reveal Animations', module)
  .add('Cards reveal Animations', () => (<RederContent/>))
