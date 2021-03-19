import React, { useCallback } from 'react'
import { StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { palette } from '../../../theme/palette'
import { Device } from '@utils'

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 190 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableName: {
    color: palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10,
    opacity: 0.35
  } as TextStyle,

})

export const useGameDetails = function(gameState) {

  const renderTableDetails = useCallback(() => {
    return (
      <>
        <View style={styles.Container}>
          <Text style={styles.TableName}>{gameState.state.gameName}</Text>
          {(gameState.state.gameSmallBlind && gameState.state.gameBigBlind) &&
          <Text style={styles.TableName}>Blinds: {gameState.state.gameSmallBlind}/{gameState.state.gameBigBlind} ({gameState.state.anteAmount})</Text>}
        </View>
      </>
    )
  }, [])

  return {
    renderTableDetails,
  }
}
