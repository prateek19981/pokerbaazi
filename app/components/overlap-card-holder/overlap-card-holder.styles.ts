import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  cardIcon: {
    width: 24,
    height: 37,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyEDE
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
  } as ViewStyle,

  CardsContainer: {
    flexDirection: 'row',
    height: 37
  } as ViewStyle,

  noCardText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle
})
