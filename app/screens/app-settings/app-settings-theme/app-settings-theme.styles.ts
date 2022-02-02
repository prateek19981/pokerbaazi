import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    borderBottomWidth: 1,
  } as ViewStyle,

  ThemeSection: {
    marginTop: 20,
  } as ViewStyle,

  CardView: {
    paddingHorizontal: 10,
    paddingVertical: 0,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
  } as ViewStyle,

  CheckBoxImage: {
    tintColor: colors.palette.greyCC,
    height: 20,
    width: 20,
    opacity: 0
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue01,
    height: 20,
    width: 20,
  } as ImageStyle,

  AppThemeItemContainer: {
    flexDirection: 'row',
    paddingRight: 12,
    paddingLeft: 10,
    justifyContent: 'space-between',
    paddingVertical: 14,
  } as ViewStyle,

  AppThemeItemContainerText: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    lineHeight: 20,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,
})
