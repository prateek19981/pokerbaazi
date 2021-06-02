import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    width: '100%',
    height: '100%',
    flex: 1,
  } as ViewStyle,

  Animations: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A,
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
  } as ViewStyle,

  StarImage: {
    position: 'absolute',
    height: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
    top: 8 * Device.tableScale,
  } as ImageStyle,

  ButtonHand: {
    position: 'absolute',
    bottom: Device.tableScale,
    left: 20 * Device.tableScale,
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 11,
  } as ViewStyle,

  ButtonChat: {
    position: 'absolute',
    bottom: Device.tableScale,
    right: 20 * Device.tableScale,
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 11,
  } as ViewStyle,

  TableContainer: {
    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
    zIndex: 0 // This should be zero in order to handle chat modal opening when buy-in modal is opened and to fix tounrey message visibility
    // padding: 30, // Use this to control the size of a table image
  } as ViewStyle,

  TableBackground: {
    width: Device.tableWidth,
    height: Device.tableHeight,
  } as ImageStyle,

  CenteredText: {
    position: 'absolute',
    width: 150,
    height: 18,
    marginLeft: -75 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -9 * Device.tableScale + Device.tableHeight / 2,
    textAlign: 'center',
    color: colors.palette.whiteFF,
  } as TextStyle

})
