import * as React from 'react'
import { useRef } from 'react'
import { UseCase } from '../../views'
import { Button } from 'react-native-elements'
import { BankComponent } from '../../../app/screens/table-main/components/animation-chips-dealing/bank-component'
import { userPositions, chipPositions, _bankPosition } from '../../../app/screens/table-main/components/animation-chips-dealing/chip.style'
import { MoveChips } from '../../../app/screens/table-main/components/animation-chips-dealing/move-chips'

import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native'

declare const module

const styles = StyleSheet.create({
  rowContainer: {
    height: 700,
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

export const ChipsStory: React.FunctionComponent = () => {
  let bankRef = useRef(null).current
  let chipRef = useRef(null).current

  return (
    <>
      <BankComponent
        ref={ref => (bankRef = ref)}
      />
      <MoveChips
        ref={ref => (chipRef = ref)}
        userPositions={userPositions}
        chipPositions={chipPositions}
        bankPosition={_bankPosition}
        onCollectChipsFinished={(amount) => bankRef.startBankBumpAnimation(amount)}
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
              onPress={() => chipRef.betChips(0, 0, 100)}
              containerStyle={styles.animationsButton}
            />
            <Button
              title="Chip collection"
              onPress={() => chipRef.collectChips(0)}
              containerStyle={styles.animationsButton}
            />
          </View>
        </UseCase>
      </>

    </>
  )
}
