import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    flex: 1,
    zIndex: Z_INDEX_BLOCKS.COMMON_MODAL,
    top: Device.screenHeight / 2.4,
  } as ViewStyle,

  MessageContainer: {
    maxWidth: Math.min(Device.screenWidth, 360) - 32,
    paddingHorizontal: 12 * Device.tableScale,
    paddingVertical: 12 * Device.tableScale,
    borderRadius: 8 * Device.tableScale,
    backgroundColor: colors.palette.black75,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Message: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    textAlign: 'center',
  } as TextStyle,

})
