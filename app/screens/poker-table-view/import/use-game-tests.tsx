import React, { useCallback } from 'react'
import { InteractionManager, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { colors } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { palette } from '../../../theme/palette'
import { Device } from '@utils'
import { PokerTableView } from '../../../models/poker-tables/poker-table-view'

const styles = StyleSheet.create({
  TestButtonsContainer: {
    position: 'absolute',
    bottom: 130 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TestRoomId: {
    color: palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
  } as TextStyle,

  TestButton: {
    alignItems: 'center',
    height: 17 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
    paddingVertical: 0,
  } as ViewStyle,

  TestButtonTitle: {
    fontSize: 12, textAlign: 'center'
  } as TextStyle,

})

export const useGameTests = function(table: PokerTableView, points, modals) {

  const navigation = useNavigation()
  const store = useStores()

  const handleTest = useCallback(async () => {
    points.shiftSeats(0, 0, 0)
    // table.c.fireAnimationEvent('table-shift-players', { roomId: table.roomId + 1 })
  }, [])

  const renderButtons = useCallback(() => {
    return Device.isDebug && (
      <>
        <View style={styles.TestButtonsContainer}>
          <Button buttonStyle={styles.TestButton} onPress={handleTest} title="Test" titleStyle={styles.TestButtonTitle}/>
          <Text style={styles.TestRoomId}>Room ID: {table.roomId}</Text>
        </View>
      </>
    )
  }, [])

  return {
    renderButtons,
  }
}
