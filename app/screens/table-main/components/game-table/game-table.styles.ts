import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  StarHonors: {
    position: 'absolute',
    top: 10 * Device.tableScale,
    right: 10 * Device.tableScale,
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
  },

  StarImage: {
    position: 'absolute',
    height: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
    top: 8 * Device.tableScale,
  },

  ButtonHand: {
    position: 'absolute',
    bottom: 0,
    left: 20 * Device.tableScale,
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue3E,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ButtonChat: {
    position: 'absolute',
    bottom: 0,
    right: 20 * Device.tableScale,
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue3E,
    justifyContent: 'center',
    alignItems: 'center',
  },

  TableContainer: {
    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
    // backgroundColor: 'red',
  } as ViewStyle,

  TableBackground: {
    width: '100%',
    height: '100%',
  } as ImageStyle,
})
