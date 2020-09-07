import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    // width: '100%',
    // height: '100%',
    flex: 1,
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  Animations: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  } as ViewStyle,

  Point: {
    position: 'absolute',
    width: 5 * Device.tableScale,
    height: 5 * Device.tableScale,
    borderRadius: 5 * Device.tableScale,
    marginLeft: -2.5 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -2.5 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.whiteFF,
  } as ViewStyle,

  StarHonors: {
    position: 'absolute',
    top: 45 * Device.tableScale,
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
    bottom: 20 * Device.tableScale,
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
    bottom: 20 * Device.tableScale,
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
    padding: 20, // Use this to control the size of a table image
  } as ViewStyle,

  TableBackground: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  TestsContainer: {
    position: 'absolute',
    bottom: 360,
    left: 70,
    right: 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonTest: {
    width: 20,
    height: 20,
    marginBottom: 10,
    marginHorizontal: 5,
    padding: 0,
  } as ViewStyle,
})
