import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const RANK_MESSAGE_COLOR = ['#134A32FF', '#134A32C0', '#134A3250', colors.palette.transparent]
export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    zIndex: 19,
    justifyContent: 'center',
    paddingLeft: 4 * Device.tableScale,
    borderBottomLeftRadius: 4 * Device.tableScale,
  } as ViewStyle,

  Message: {
    color: colors.palette.yellowF8CA,
    fontFamily: fonts.semibold,
    fontSize: 10 * Device.tableScale,
    width: '100%',
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 * Device.tableScale },
    textShadowRadius: 0,
  } as TextStyle,

  MessageBottom: {
    fontSize: 13 * Device.tableScale,
    transform: [{ rotateY: '0deg' }],
  } as TextStyle,

  MessageRight: {
    transform: [{ rotateY: '180deg' }],
    textAlign: 'right'
  } as TextStyle,

  MessageLoss: {
    color: colors.palette.redFE48,
  } as TextStyle

})
