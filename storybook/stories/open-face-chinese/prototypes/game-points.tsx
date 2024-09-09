import React, { JSX } from 'react'
import { StyleSheet, View } from 'react-native'

import { Device } from '@utils'
import { colors } from '@theme'

import { UseCase } from '../../../views'
import { useGamePoints } from '../../../../app/screens/poker-tables/poker-table-view-ofc/import/use-game-points'

const styles = StyleSheet.create({

  Container: {
    width: Device.tableWidth,
    height: 700,
    backgroundColor: colors.palette.black1A
  },

  Desk: {
    top: 60,
    position: 'absolute',
    width: '100%',
    height: '100%'
  }

})

export const GamePoints = (): JSX.Element => {
  const points = useGamePoints(3)
  return (
    <UseCase text={'Game Points'} noPad>
      <View style={styles.Container}>
        <View style={styles.Desk}>
          {points.renderTestPoints()}
        </View>
      </View>
    </UseCase>
  )
}
