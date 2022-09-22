import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardIcon: {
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

  OverlapCardHolderContainer: {
    flexDirection: 'row',
    height: 37,
    alignItems: 'center'
  } as ViewStyle,

  NoCardText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle
})
