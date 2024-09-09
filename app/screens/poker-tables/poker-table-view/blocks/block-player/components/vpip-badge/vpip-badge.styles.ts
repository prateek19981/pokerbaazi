import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const VPIP_WIDTH = 20 * Device.tableScale
export const VPIP_HEIGHT = 12 * Device.tableScale

export const styles = StyleSheet.create({

  VPIPContainer: {
    position: 'absolute',
    bottom: PLAYER_WIDTH * 0.58,
    right: 0.75 * Device.tableScale,
    width: VPIP_WIDTH,
    backgroundColor: colors.palette.red2b,
    borderRadius: 2.2 * Device.tableScale,
    borderColor: colors.palette.white,
    borderWidth: 0.5 * Device.tableScale,
  } as ViewStyle,

  VPIPContainerBlackout: {
    borderColor: colors.palette.black00,
  } as ViewStyle,

  VPIPText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 9 * Device.tableScale,
    fontFamily: fonts.medium,
  } as TextStyle,

  VPIPTextBlackout: {
    color: colors.palette.whiteA0,
  } as TextStyle

})
