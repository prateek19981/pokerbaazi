import { ImageStyle, StyleSheet } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'
import { Device, toRound } from '@utils'

export const SEAT_SIZE = toRound(26 * Device.tableScale, 2) || Math.round(26 * Device.tableScale)
export const PLAYER_WIDTH = 62 * Device.tableScale

export const styles = StyleSheet.create({

  SeatButton: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    height: SEAT_SIZE,
    width: SEAT_SIZE,
    top: (PLAYER_WIDTH - SEAT_SIZE) / 2
  } as ImageStyle

})
