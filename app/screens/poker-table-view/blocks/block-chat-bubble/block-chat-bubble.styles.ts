import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

const tableScale = Device.tableScale
const isIOS = Device.isIOS

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    zIndex: 100,
    top: Device.tableHeight / 2,
    left: Device.tableWidth / 2,
    height: 46 * tableScale,
    width: 100 * tableScale,
    justifyContent: 'flex-end',
  } as ViewStyle,

  MessageTextContainer: {
    position: 'absolute',
    zIndex: 100,
    opacity: 0,
  } as ViewStyle,

  DownArrow: {
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderLeftWidth: 5 * tableScale,
    borderRightWidth: 5 * tableScale,
    borderTopWidth: 5 * tableScale,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderTopColor: colors.palette.black,
    margin: 0,
    marginLeft: 12 * tableScale,
    position: 'absolute',
    alignSelf: 'flex-start',
    zIndex: 100,
    top: Device.tableHeight / 2,
    left: Device.tableWidth / 2,
    display: 'none',
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  MessageInputTextContainer: {
    justifyContent: 'flex-start',
    minWidth: 35 * tableScale,
    minHeight: 22 * tableScale,
    alignItems: 'center',
    backgroundColor: colors.palette.black,
    borderRadius: 4 * tableScale,
    display: 'none',
  } as ViewStyle,

  MessageTextInput: {
    color: colors.palette.whiteFF,
    fontSize: isIOS ? 7.5 * Device.tableScale : 7.5 * Device.tableScale,
    backgroundColor: colors.palette.black,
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
    backgroundColor: colors.palette.black,
    marginHorizontal: isIOS ? 4 * tableScale : 7.8 * tableScale,
    paddingHorizontal: 0,
    paddingTop: isIOS ? 8 * tableScale : 7 * tableScale,
    paddingBottom: isIOS ? 8 * tableScale : 7 * tableScale,
    includeFontPadding: false,
    textAlignVertical: 'center',
  } as TextStyle,
})
