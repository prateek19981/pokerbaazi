import React, { useCallback } from 'react'
import { InteractionManager, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { palette } from '../../../theme/palette'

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

  TestRoomId: {
    color: palette.whiteFF,
    marginRight: 8,
  } as TextStyle,

  TestButton: {
    // width: 20,
    height: 20,
    marginVertical: 5,
    marginHorizontal: 5,
    paddingHorizontal: 5,
    paddingVertical: 0,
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
    requestAnimationFrame(() => {
      navigation.navigate('HomeNavigator')
    })
  }, [])

  const renderButtons = useCallback(() => (
    <>
      <View style={styles.TestButtonsContainer}>
        <Text style={styles.TestRoomId}>{table.roomId}</Text>
        <Button buttonStyle={styles.TestButton} onPress={handleTest} title="Test" />
      </View>
    </>
  ), [])

  return {
    renderButtons,
  }
}
