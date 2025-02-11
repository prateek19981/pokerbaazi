import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    alignItems: 'center',
    alignContent: 'center',
    backgroundColor: colors.palette.white
  } as ViewStyle,
  Header: {
    color: colors.palette.black00,
    fontSize: 20,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginBottom: 24
  } as TextStyle,
  Image: {
    height: Device.screenWidth / 3,
    width: Device.screenWidth / 3
  } as ImageStyle,
  DescriptionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
  DescriptionHeader: {
    color: colors.palette.black00,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,
  DescriptionMessage: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center'
  } as TextStyle,
  RestartButton: {
    marginTop: 16,
    flexDirection: 'row',
    backgroundColor: colors.palette.blue,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8
  } as ViewStyle,
  RestartButtonText: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle
})
