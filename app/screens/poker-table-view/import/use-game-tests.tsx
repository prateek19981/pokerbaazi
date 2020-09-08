import React from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'

const styles = StyleSheet.create({
  TestsContainer: {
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

  ButtonTest: {
    width: 20,
    height: 20,
    marginVertical: 5,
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

export const useGameTests = (ready, seats, points, modals, events, blocks) => {

  const testShiftSeats = () => points.current.shiftSeats(random('seat-shift', 0, seats), 0, 500)
  const testShiftPoint = () => points.current.shiftPoint(random('seat-point', 0, seats), points.current.dealer[random('seat-point-id', 0, 1)])
  const testBuyInModal = () => modals.testBuyInModal()
  const testUserTurnModal = () => modals.testUserTurnModal()
  const testDealerShow = () => blocks.animationDealerRef.current.show(0, random('dealer-point', 0, seats))

  // events.onTableReady((table) => {
  //   console.log('Table: ', JSON.stringify(table.roomSpecs))
  // })

  // events.onTableEvent((table, event, params) => {
  //   console.log(`Event [${table.roomId}] [${event}]: `, JSON.stringify(params))
  // })

  const renderButtons = () => (
    <View style={styles.TestsContainer}>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testBuyInModal} title="3"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testUserTurnModal} title="4"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testDealerShow} title="5"/>
    </View>
  )

  return {
    renderButtons,
    testShiftSeats,
    testShiftPoint,
    testBuyInModal,
    testUserTurnModal,
  }
}
