import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../../theme'
import { Device } from '../../../../../utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 170 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.DETAILS,
  } as ViewStyle,

  TableName: {
    color: colors.palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10,
    fontFamily: fonts.regular,
    opacity: 0.35,
    textAlign: 'center',
  } as TextStyle,
})
