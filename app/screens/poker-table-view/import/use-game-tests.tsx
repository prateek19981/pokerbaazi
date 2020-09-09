import React from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'
// import { mockChipsEvents } from './mock-events'
// import { useTestCase } from './use-game-tests-case'

const styles = StyleSheet.create({
  TestButtonsContainer: {
    position: 'absolute',
    bottom: 360,
    left: '50%',
    width: 90,
    marginLeft: -90 / 2,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TestsContainer2: {
    position: 'absolute',
    bottom: 230,
    left: 70,
    right: 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonTest: {
    width: 20,
    height: 20,
    marginVertical: 5,
    marginHorizontal: 5,
    padding: 0,
  } as ViewStyle,

  ButtonPlayer: {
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

export const useGameTests = (ready, seats, points, modals) => {

  const testShiftSeats = () => points.shiftSeats(random('seat-shift', 0, seats), 0, 500)
  const testShiftPoint = () => points.shiftPoint(random('seat-point', 0, seats), points.dealer[random('seat-point-id', 0, 1)])
  const testBuyInModal = () => modals.testBuyInModal()
  const testUserTurnModal = () => modals.testUserTurnModal()
  const testDealerShow = () => blocks.dealer.current.show(0, random('dealer-point', 0, seats))

  // const testCase = useTestCase(mockChipsEvents, (event, params) => {

  // })

  // events.onTableReady((table) => {
  //   console.log('Table: ', JSON.stringify(table.roomSpecs))
  // })

  // events.onTableEvent((table, event, params) => {
  //   console.log(`Event [${table.roomId}] [${event}]: `, JSON.stringify(params))
  // })

  const renderButtons = () => (
    <>
      <View style={styles.TestButtonsContainer}>
        <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
        <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
        <Button buttonStyle={styles.ButtonTest} onPress={testBuyInModal} title="3"/>
        <Button buttonStyle={styles.ButtonTest} onPress={testUserTurnModal} title="4"/>
        <Button buttonStyle={styles.ButtonTest} onPress={testDealerShow} title="5"/>
      </View>
      {/* <View style={styles.TestsContainer2}>
        <Button buttonStyle={styles.ButtonPlayer} onPress={testCase.prev} title={'\u23EA'}/>
        <Button buttonStyle={styles.ButtonPlayer} onPress={testCase.togglePlay} title={testCase.isPlaying ? '\u23F8' : '\u25B6'}/>
        <Button buttonStyle={styles.ButtonPlayer} onPress={testCase.next} title={'\u23E9'}/>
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
