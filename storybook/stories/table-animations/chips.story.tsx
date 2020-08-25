import * as React from 'react'
import { useRef } from 'react'
import { UseCase } from '../../views'
import { Button } from 'react-native-elements'
import { BankComponent } from '../../../app/screens/table-main/components/animation-chips-dealing/bank-component'
import { ChipDealing } from '../../../app/screens/table-main/components/animation-chips-dealing/chips-dealing'

import { StyleSheet, View, ViewStyle } from 'react-native'

declare const module

const styles = StyleSheet.create({
  rowContainer: {
    height: 500,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  animationsButton: {
    margin: 5,
  } as ViewStyle,
})

export const ChipsStory: React.FunctionComponent = () => {
  let bankRef = useRef(null).current
  let chipRef = useRef(null).current

  return (
    <UseCase text="Chip">
      <BankComponent
        ref={ref => (bankRef = ref)}
      />
      <ChipDealing
        ref={ref => (chipRef = ref)}
        onChipsCollectEnd={(amount) => bankRef.startBankBumpAnimation(amount)}
      />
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
    </UseCase>
  )
}
