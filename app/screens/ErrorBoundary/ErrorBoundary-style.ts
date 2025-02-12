import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.palette.white
  } as ViewStyle,
  Header: {
    top: Device.verticalScale(180),
    color: colors.palette.black00,
    fontSize: 20,
    fontWeight:'400',
    textAlign: 'center',
    lineHeight: 21,
    marginHorizontal: 8
  } as TextStyle,
  Image: {
    height: 124,
    width: 124
  } as ImageStyle,
  DescriptionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
  DescriptionHeader: {
    color: colors.palette.black00,
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,
  DescriptionMessage: {
    color: colors.palette.grey,
    fontWeight: '400',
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
