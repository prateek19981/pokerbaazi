import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

const SMALLER_DEVICE = Device.screenHeight < 700
export const OFC_FOOTER_HEIGHT = 129 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    bottom: (SMALLER_DEVICE ? -28 : 0) * Device.tableScale,
    zIndex: 18
  },

  SvgContainer: {
    height: OFC_FOOTER_HEIGHT,
    width: Device.screenWidth,
  },

  Button: {
    position: 'absolute',
    bottom: 45 * Device.tableScale,
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    // borderWidth: 2 * Device.tableScale,
    // borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ButtonHand: {
    left: 20 * Device.tableScale,
  },

  ButtonChat: {
    right: 20 * Device.tableScale,
  },

})
