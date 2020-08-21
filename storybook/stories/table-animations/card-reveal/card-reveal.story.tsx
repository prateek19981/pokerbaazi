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
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  animationsButton: {
    margin: 5,
  } as ViewStyle,

  resetButton: {
    marginHorizontal: 40,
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
          <View style={styles.rowContainer}>
            <Button
              title="Reveal cards"
              onPress={() => cardsBetRef.revealCards(cardsArr)}
              containerStyle={styles.animationsButton}
            />
            {/* <Button */}
            {/*  title="Turn" */}
            {/*  onPress={() => cardsBetRef.turnRoundAnimation()} */}
            {/*  containerStyle={styles.animationsButton} */}
            {/* /> */}
            {/* <Button */}
            {/*  title="River" */}
            {/*  onPress={() => cardsBetRef.riverRoundAnimation()} */}
            {/*  containerStyle={styles.animationsButton} */}
            {/* /> */}
          </View>
          {/* <Button */}
          {/*  title="Set Cards" */}
          {/*  onPress={() => cardsBetRef.setArrOfCards(cardsArr)} */}
          {/*  containerStyle={{ marginHorizontal: 40, marginBottom: 5 }} */}
          {/* /> */}
          <Button
            title="Reset animation"
            onPress={() => cardsBetRef.reset()}
            containerStyle={styles.resetButton}
          />
        </UseCase>
      </>

    </>
  )
}

storiesOf('Cards reveal Animations', module)
  .add('Cards reveal Animations', () => (<RederContent/>))
