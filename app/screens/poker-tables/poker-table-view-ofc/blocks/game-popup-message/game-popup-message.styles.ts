import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    top: Device.screenHeight / 2.5,
    zIndex: Z_INDEX_BLOCKS.COMMON_MODAL
  } as ViewStyle,

  Message: {
    padding: 8 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    textAlign: 'center',
    backgroundColor: colors.palette.black75,
    marginHorizontal: 5 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    overflow: 'hidden'
  } as TextStyle,

})
