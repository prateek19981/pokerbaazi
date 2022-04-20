import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

console.log('Device.tableShift', Device.tableShift)
export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TableBackgroundContainer: {
    position: 'absolute',
    top: Device.tableShift,
  } as ImageStyle,

  TableBackground: {
    width: Device.tableWidth,
    height: Device.tableHeight,
  } as ImageStyle,

  TableContentContainer: {
    color: colors.palette.white,
    position: 'absolute',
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
