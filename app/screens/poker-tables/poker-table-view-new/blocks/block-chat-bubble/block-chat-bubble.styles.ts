import { Device } from '@utils'
import { StyleSheet, TextStyle, Platform } from "react-native"
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'
import { wrap } from '@sentry/react-native'

export const styles = StyleSheet.create({
  Message: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.CHAT_BUBBLE,
    display: 'flex',
    flexWrap: 'wrap',
    minHeight: Platform.OS === 'ios' ? 32 * Device.tableScale : 20 * Device.tableScale,
    maxHeight: Platform.OS === 'ios' ? 80 * Device.tableScale : 85 * Device.tableScale,
    minWidth: 25 * Device.tableScale,
    maxWidth: Platform.OS === 'ios' ? 100 * Device.tableScale : 100 * Device.tableScale,
    backgroundColor: colors.palette.black75,
    borderRadius: 4 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    paddingHorizontal: Platform.OS === 'ios' ? 3 * Device.tableScale : 5 * Device.tableScale,
    includeFontPadding: false,
    textAlignVertical: "center",
    textAlignHorizontal: "center",
    paddingVertical: Platform.OS === 'ios' ? 3 * Device.tableScale : 4 * Device.tableScale,
  } as TextStyle,

})
