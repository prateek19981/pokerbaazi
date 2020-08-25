import * as React from 'react'
import { useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { CardReveal } from '../../../app/screens/table-main/components/animation-card-reveal/card-reveal'
import { UseCase } from '../../views'
import { Device } from '@utils'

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

export const CardRevealStory: React.FunctionComponent = () => {
  let cardsBetRef = useRef(null).current

  return (
    <>
      <UseCase text="Card Reveal">
        <View style={{ height: 250, alignItems: 'center', justifyContent: 'center' }}>
          <CardReveal ref={ref => (cardsBetRef = ref)} />
          <View style={{ position: 'absolute', top: 0 }}>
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
          </View>
        </View>
      </UseCase>

    </>
  )
}
