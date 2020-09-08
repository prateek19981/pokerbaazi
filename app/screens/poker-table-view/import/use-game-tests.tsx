import React from 'react'
import { View } from 'react-native'
import { styles } from '../poker-table-view.styles'
import { Button } from 'react-native-elements'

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

export const useGameTests = (ready, points, modals, events) => {

  const testShiftSeats = () => points.shiftSeats(random('seat-shift', 0, 7), 0, 500)
  const testShiftPoint = () => points.shiftPoint(random('seat-point', 0, 7), points.dealer[random('seat-point-id', 0, 1)])
  const testBuyInModal = () => modals.testBuyInModal()
  const testUserTurnModal = () => modals.testUserTurnModal()

  // events.onTableReady((table) => {
  //   console.log('Table: ', JSON.stringify(table.roomSpecs))
  // })
  //
  // events.onTableEvent((table, event, params) => {
  //   console.log(`Event [${table.roomId}] [${event}]: `, JSON.stringify(params))
  // })

  const renderButtons = () => (
    <View style={styles.TestsContainer}>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testBuyInModal} title="3"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testUserTurnModal} title="4"/>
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
