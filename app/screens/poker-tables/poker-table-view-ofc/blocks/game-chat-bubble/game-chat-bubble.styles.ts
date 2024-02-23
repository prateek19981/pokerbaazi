import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'

export const ARROW_SIZE = 10 * Device.tableScale
const CHAT_BUBBLE_COLOR = colors.palette.blackT80

export const styles = StyleSheet.create({
  MessageView: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.CHAT_BUBBLE,
    width: 120 * Device.tableScale,
    height: 50 * Device.tableScale,
  } as ViewStyle,

  MessageContentView: {
    width: 120 * Device.tableScale,
    backgroundColor: CHAT_BUBBLE_COLOR,
    borderRadius: 8 * Device.tableScale,
    padding: 8 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  MessageInnerView: {
    bottom: 0,
    position: 'absolute',
  } as ViewStyle,

  Message: {
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    width: 104 * Device.tableScale,
    textAlign: 'left',
  } as TextStyle,

})
