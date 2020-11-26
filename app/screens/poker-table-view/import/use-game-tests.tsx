import React, { useCallback } from 'react'
import { InteractionManager, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { palette } from '../../../theme/palette'
import { Device } from '@utils'
import { config } from '@config'

const styles = StyleSheet.create({
  TestButtonsContainer: {
    position: 'absolute',
    bottom: 140 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TestRoomId: {
    color: palette.whiteFF,
    marginRight: 8 * Device.tableScale,
  } as TextStyle,

  TestButton: {
    height: 20 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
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

  const renderButtons = useCallback(() => {
    return config.IS_DEV && (
      <>
        <View style={styles.TestButtonsContainer}>
          <Button buttonStyle={styles.TestButton} onPress={handleTest} title="Test" />
          <Text style={styles.TestRoomId}>Room ID: {table.roomId}</Text>
        </View>
      </>
    )
  }, [])

  return {
    renderButtons,
  }
}
