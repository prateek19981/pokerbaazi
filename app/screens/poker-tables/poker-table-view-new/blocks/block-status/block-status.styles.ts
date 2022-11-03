import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const STATUS_WIDTH = 25 * Device.tableScale
export const STATUS_HEIGHT = 25 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: STATUS_WIDTH,
    height: STATUS_HEIGHT,
  }
})
