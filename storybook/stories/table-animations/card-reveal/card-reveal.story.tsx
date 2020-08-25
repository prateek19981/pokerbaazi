import * as React from 'react'
import { useRef } from 'react'
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Button } from 'react-native-elements'

import { UseCase } from '../../../views'
import { CardReveal } from './card-reveal'

declare const module

const styles = StyleSheet.create({
  button: {
    margin: 5,
  } as ViewStyle,
})

const cardsArr = [
  { card: '3S' },
  { card: '4S' },
  { card: 'QH' },
  { card: 'AH' },
  { card: '8H' },
]

export const RederContent: React.FunctionComponent = () => {
  let cardsBetRef = useRef(null).current

  return (
    <>
      <UseCase>
        <Button
          title="Flop"
          onPress={() => cardsBetRef.reveal(cardsArr.slice(0, 3))}
          containerStyle={styles.button}
        />
        <Button
          title="Turn"
          onPress={() => cardsBetRef.reveal(cardsArr.slice(0, 4))}
          containerStyle={styles.button}
        />
        <Button
          title="River"
          onPress={() => cardsBetRef.reveal(cardsArr)}
          containerStyle={styles.button}
        />
        <Button
          title="Reset animation"
          onPress={() => cardsBetRef.reset()}
          containerStyle={styles.button}
        />
      </UseCase>
      <View style={{ flex: 1, marginTop: -100, marginLeft: -30 }}>
        <CardReveal ref={ref => (cardsBetRef = ref)} />
      </View>
    </>
  )
}

storiesOf('Cards reveal Animations', module)
  .add('Cards reveal Animations', () => (<RederContent/>))
