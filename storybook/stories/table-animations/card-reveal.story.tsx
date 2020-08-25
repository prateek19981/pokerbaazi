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
  const cardsBetRef = useRef(null)

  return (
    <>
      <UseCase>
        <Button
          title="Flop"
          onPress={() => cardsBetRef.current.openCards(0, cardsArr.slice(0, 3))}
          containerStyle={styles.button}
        />
        <Button
          title="Turn"
          onPress={() => cardsBetRef.current.openCards(0, cardsArr.slice(0, 4))}
          containerStyle={styles.button}
        />
        <Button
          title="River"
          onPress={() => cardsBetRef.current.openCards(0, cardsArr)}
          containerStyle={styles.button}
        />
        <Button
          title="Highlight animation"
          onPress={() => cardsBetRef.current.highlightCards(0, cardsArr.slice(1, 3))}
          containerStyle={styles.button}
        />
        <Button
          title="Reset animation"
          onPress={() => cardsBetRef.current.reset()}
          containerStyle={styles.button}
        />

      </UseCase>
      <View style={{ width: '100%', height: Device.screenHeight }}>
        <CardReveal ref={cardsBetRef} />
      </View>
    </>
  )
}
