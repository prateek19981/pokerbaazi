import React, { useCallback } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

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
    // width: 20,
    height: 20,
    marginVertical: 5,
    marginHorizontal: 5,
    paddingHorizontal: 5,
    paddingVertical: 0,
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

export const useGameTests = function(table, points, modals) {

  const navigation = useNavigation()
  const store = useStores()

  const handleTest = useCallback(async () => {
    console.log('Disconnecting table socket - ', table.roomId)
    table.c.disconnect()
  }, [])

  const handleBack = useCallback(async () => {
    navigation.navigate('LobbyNavigator')
  }, [])

  const handleExit = useCallback(async () => {
    const table = store.PokerTables.getActiveTable()
    await store.PokerTables.exitTable(table)
    store.PokerTables.hasOpenTables
      ? navigation.navigate(store.PokerTables.activeTable.id)
      : navigation.navigate('LobbyNavigator')
  }, [])

  const renderButtons = useCallback(() => (
    <>
      <View style={styles.TestButtonsContainer}>
        <Button buttonStyle={styles.TestButton} onPress={handleTest} title="Test" />
        <Button buttonStyle={styles.TestButton} onPress={handleExit} title="Exit" />
        <Button buttonStyle={styles.TestButton} onPress={handleBack} title="Back" />
      </View>
    </>
  ), [])

  return {
    renderButtons,
  }
}
