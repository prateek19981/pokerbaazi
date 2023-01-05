import { Device } from '@utils'
import { StyleSheet, TextStyle } from "react-native"
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({

  Message: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.CHAT_BUBBLE,
    minHeight: 22 * Device.tableScale,
    maxHeight: 80 * Device.tableScale,
    width: 100 * Device.tableScale,
    backgroundColor: colors.palette.black75,
    borderRadius: 4 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    paddingHorizontal: 5 * Device.tableScale,
    includeFontPadding: false,
    textAlignVertical: "center",
    paddingVertical: 5 * Device.tableScale,
  } as TextStyle,

})
