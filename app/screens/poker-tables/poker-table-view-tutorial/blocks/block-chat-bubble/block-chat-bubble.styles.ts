import { Device } from '@utils'
import { StyleSheet, TextStyle, Platform } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

export const styles = StyleSheet.create({
  MessageView: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.CHAT_BUBBLE,
    maxWidth: 100 * Device.tableScale,
    backgroundColor: colors.palette.black75,
    borderRadius: 4 * Device.tableScale,
    padding: 5 * Device.tableScale,
    paddingTop: Platform.OS === 'ios' ? 0 : 3 * Device.tableScale,
  },

  Message: {
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
  } as TextStyle,
})
