import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    top: 0,
    right: 0,
  } as ViewStyle,

  BackdropStyle: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  HandleIndicatorStyle: {
    backgroundColor: colors.inverseBlackWhiteColor
  } as ViewStyle,

  ContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: Device.insetBottom ? Device.insetBottom : 16,
  } as ViewStyle,

  TextImageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  TextContainer: {
    flex: 1,
  } as ViewStyle,

  OnlyTextContainer: {
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,

  Message: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 21,
    color: isDark ? colors.palette.greyA6A : colors.palette.grey64,
    marginTop: 12,
  } as TextStyle,

  SheetImage: {
    marginLeft: 16,
    width: 100,
    height: 100,
  } as ImageStyle,

  BottomSheet: {
    backgroundColor: colors.inverseWhiteBlackColor
  } as ViewStyle,

  FooterContainer: {
    marginTop: 30,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  } as ViewStyle,

  FooterButton: {
    backgroundColor: colors.palette.blue04,
    height: 48,
    borderRadius: 8,
    maxWidth: 156,
    width: 156,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FooterText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

})
