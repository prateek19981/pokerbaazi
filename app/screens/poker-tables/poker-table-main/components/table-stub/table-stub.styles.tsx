import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    width: '100%',
    height: '100%',
    flex: 1,
  } as ViewStyle,

  TableContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',

    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
    zIndex: 0 // This should be zero in order to handle chat modal opening when buy-in modal is opened and to fix tourney message visibility
    // padding: 30, // Use this to control the size of a table image
  } as ViewStyle,

  TableBackground: {
    width: Device.tableWidth,
    height: Device.tableHeight,
  },

  // Container: {
  //   width: Device.screenWidth,
  //   height: Device.screenHeight,
  //   backgroundColor: colors.palette.black1A,
  //   zIndex: 0,
  // } as ViewStyle,
  //
  // TableBackgroundContainer: {
  //   position: 'absolute',
  //   top: Device.tableShift,
  // } as ImageStyle,
  //
  // TableBackground: {
  //   width: Device.tableWidth,
  //   height: Device.tableHeight,
  // } as ImageStyle,
  //
  TableContentContainer: {
    color: colors.palette.white,
    position: 'relative',
    top: 200,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TableText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  } as TextStyle,

  TableButton: {
    fontSize: 14,
    fontFamily: fonts.regular,
    borderWidth: 1,
    backgroundColor: colors.palette.transparent,
    borderColor: colors.palette.white,
    padding: 10,
    borderRadius: 5,
    marginTop: 20
  } as ViewStyle,

  TableButtonText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle

})
