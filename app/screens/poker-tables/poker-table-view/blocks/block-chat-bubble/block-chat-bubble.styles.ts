import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const tableScale = Device.tableScale
const isIOS = Device.isIOS

export const styles = StyleSheet.create({
  Container: {
    zIndex: Z_INDEX_BLOCKS.CHAT_BUBBLE,
    top: Device.tableHeight / 2 - (80 * Device.tableScale),
    left: Device.tableWidth / 2 - 10 * Device.tableScale,
    height: 46 * tableScale,
    width: 100 * tableScale,
    justifyContent: 'flex-end',
    display: 'none',
  } as ViewStyle,

  MessageTextContainer: {
    position: 'absolute',
    zIndex: 100,
    opacity: 0,
  } as ViewStyle,

  DownArrow: {
    position: 'absolute',
    top: Device.tableHeight / 2 - 35 * Device.tableScale,
    left: Device.tableWidth / 2 - 5 * Device.tableScale,
    borderLeftWidth: 5 * tableScale,
    borderRightWidth: 5 * tableScale,
    borderTopWidth: 5 * tableScale,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderTopColor: colors.palette.black75,
    display: 'none',
    zIndex: 100,
  } as ViewStyle,

  MessageInputTextContainer: {
    justifyContent: 'flex-start',
    minWidth: 35 * tableScale,
    minHeight: 22 * tableScale,
    alignItems: 'center',
    backgroundColor: colors.palette.black75,
    borderRadius: 4 * tableScale,
  } as ViewStyle,

  MessageTextInput: {
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    marginHorizontal: isIOS ? 4 : 5.3,
    paddingHorizontal: 0,
    paddingTop: isIOS ? 8 : 0,
    paddingBottom: isIOS ? 8 : 0,
    includeFontPadding: false,
    textAlignVertical: 'center',
  } as TextStyle,

  MessageText: {
    color: colors.palette.whiteFF,
    fontSize: isIOS ? 8 * tableScale : 7.5 * tableScale,
    fontFamily: fonts.regular,
    marginHorizontal: isIOS ? 4 * tableScale : 7.8 * tableScale,
    paddingHorizontal: 0,
    paddingTop: isIOS ? 8 * tableScale : 7 * tableScale,
    paddingBottom: isIOS ? 8 * tableScale : 7 * tableScale,
    includeFontPadding: false,
    textAlignVertical: 'center',
  } as TextStyle,
})
