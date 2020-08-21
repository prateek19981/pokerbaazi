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
  let bankRef = useRef(null).current
  let chipRef = useRef(null).current

  return (
    <>
      <BankComponent
        ref={ref => (bankRef = ref)}
      />
      <ChipDealing
        ref={ref => (chipRef = ref)}
        onChipsCollectEnd={(amount) => bankRef.startBankBumpAnimation(amount)}
      />
      <>
        <UseCase>
          <View style={styles.rowContainer}>
            <Button
              title="Bunk bump"
              onPress={() => bankRef.startBankBumpAnimation(100)}
              containerStyle={styles.animationsButton}
            />
            <Button
              title="Chip betting"
              onPress={() => chipRef.chipBettingAnimation(100, { x: 100, y: 200 })}
              containerStyle={styles.animationsButton}
            />
            <Button
              title="Chip collection"
              onPress={() => chipRef.chipCollectionAnimation()}
              containerStyle={styles.animationsButton}
            />
          </View>
          {/* <Button */}
          {/*  title="Reset animation" */}
          {/*  // onPress={() => cardsBetRef.reset()} */}
          {/*  containerStyle={styles.resetButton} */}
          {/* /> */}
        </UseCase>
      </>

    </>
  )
}

storiesOf('Chips Animations', module)
  .add('Chips Animations', () => (<RederContent/>))
