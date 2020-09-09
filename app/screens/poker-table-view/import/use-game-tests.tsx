import React from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'
// import { mockChipsEvents } from './mock-events'
// import { useTestCase } from './use-game-tests-case'

const styles = StyleSheet.create({
  TestButtonsContainer: {
    position: 'absolute',
    bottom: 75,
    left: '50%',
    width: 240,
    marginLeft: -240 / 2,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TestsPlayerContainer: {
    position: 'absolute',
    bottom: 230,
    left: 70,
    right: 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TestButton: {
    width: 20,
    height: 20,
    marginVertical: 5,
    marginHorizontal: 5,
    padding: 0,
  } as ViewStyle,

  TestPlayerButton: {
    width: 20,
    height: 20,
    backgroundColor: colors.transparent,
    marginBottom: 10,
    marginHorizontal: 5,
    padding: 0,
  } as ViewStyle,
})

// Generate a new random value without repeating previous
//
const random = (() => {
  const prevValues = {}
  return (id: string, min = 0, max = 1) => {
    let newValue = null
    do newValue = Math.round(min + Math.random() * (max - min))
    while (newValue === prevValues[id])
    prevValues[id] = newValue
    return newValue
  }
})()

export const useGameTests = (table, points, modals) => {

  const testShiftSeats = () => points.shiftSeats(random('seat-shift', 0, table.numberOfSeats), 0, 500)
  const testShiftPoint = () => points.shiftPoint(random('seat-point', 0, table.numberOfSeats), points.dealer[random('seat-point-id', 0, 1)])
  const testBuyInModal = () => modals.testBuyInModal()
  const testUserTurnModal = () => modals.testUserTurnModal()

  const renderButtons = () => (
    <>
      <View style={styles.TestButtonsContainer}>
        <Button buttonStyle={styles.TestButton} onPress={testShiftSeats} title="1"/>
        <Button buttonStyle={styles.TestButton} onPress={testShiftPoint} title="2"/>
        <Button buttonStyle={styles.TestButton} onPress={testBuyInModal} title="3"/>
        <Button buttonStyle={styles.TestButton} onPress={testUserTurnModal} title="4"/>
      </View>
      {/* <View style={styles.TestsPlayerContainer}>
        <Button buttonStyle={styles.TestPlayerButton} onPress={testCase.prev} title={'\u23EA'}/>
        <Button buttonStyle={styles.TestPlayerButton} onPress={testCase.togglePlay} title={testCase.isPlaying ? '\u23F8' : '\u25B6'}/>
        <Button buttonStyle={styles.TestPlayerButton} onPress={testCase.next} title={'\u23E9'}/>
      </View> */}
    </>

  )

  return {
    renderButtons,
    testShiftSeats,
    testShiftPoint,
    testBuyInModal,
    testUserTurnModal,
  }
}
