import React, { useCallback } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'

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

export const useGameTests = (table, points, modals) => {

  const testValue = useCallback(() => table.testChangeValue(), [])
  const testArray = useCallback(() => table.testChangeArray(), [])
  const testObject = useCallback(() => table.testChangeObject(), [])
  const testInit = useCallback(async () => {
    const result = await table.c.init()
    console.log('Init result: ', JSON.stringify(result))
  }, [])

  const renderButtons = useCallback(() => (
    <>
      <View style={styles.TestButtonsContainer}>
        <Button buttonStyle={styles.TestButton} onPress={testValue} title="Test Value" />
        <Button buttonStyle={styles.TestButton} onPress={testArray} title="Test Array" />
        <Button buttonStyle={styles.TestButton} onPress={testObject} title="Test Object" />
        <Button buttonStyle={styles.TestButton} onPress={testInit} title="Test Init" />
      </View>
    </>
  ), [])

  return {
    renderButtons,
  }
}
