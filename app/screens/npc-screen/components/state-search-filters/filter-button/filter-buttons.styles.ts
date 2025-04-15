import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ButtonBorder: {
    borderRadius: 8,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderWidth: 1,
    borderColor: colors.palette.blueC67,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 32,
    justifyContent: 'center'
  } as ViewStyle,

  ButtonBorderNormal: {
    marginRight: 8
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.filterInactiveTextColor,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16
  } as TextStyle,

  IconContainer: {
    width: 16
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3
  } as ImageStyle,

  FilterIconStyle: {
    marginRight: 6
  } as ImageStyle

})
