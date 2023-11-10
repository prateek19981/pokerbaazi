import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    top: 0,
    right: 0,
    backgroundColor: colors.palette.black42
  } as ViewStyle,

  HandleIndicatorStyle: {
    width: 52,
    backgroundColor: colors.inverseBlackWhiteColor
  } as ViewStyle,

  ContentContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  TextContainer: {
    flex: 1,
  } as ViewStyle,

  Header: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: isDark ? colors.palette.white : colors.palette.black212,
    lineHeight: 21
  } as TextStyle,

  Message: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: isDark ? colors.palette.greyA6A : colors.palette.grey373,
    lineHeight: 18
  } as TextStyle,

  SheetImage: {
    width: 110,
    height: 110,
  } as ImageStyle,

  BottomSheet: {
    backgroundColor: colors.inverseWhiteBlackColor
  } as ViewStyle

})
