import * as React from 'react'
import { useState, useRef, forwardRef, Ref, memo, useMemo, useImperativeHandle } from 'react'
import { storiesOf } from '@storybook/react-native'
import { UseCase } from '../../../views'
import { Button } from 'react-native-elements'
import { BankComponent } from './bank-component'
import { ChipDealing } from './chips-dealing'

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

export const RederContent: React.FunctionComponent = () => {
  let cardsBetRef = useRef(null).current

  return (
    <>
      <BankComponent
        ref={ref => (cardsBetRef = ref)} />
      <>
        <UseCase>
          <View style={styles.rowContainer}>
            <Button
              title="Reveal cards"
              // onPress={() => cardsBetRef.revealCards(cardsArr)}
              containerStyle={styles.animationsButton}
            />
          </View>
          <Button
            title="Reset animation"
            // onPress={() => cardsBetRef.reset()}
            containerStyle={styles.resetButton}
          />
        </UseCase>
      </>

    </>
  )
}

storiesOf('Chips Animations', module)
  .add('Chips Animations', () => (<RederContent/>))
