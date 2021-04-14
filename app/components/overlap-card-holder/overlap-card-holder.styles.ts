import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  cardIcon: {
    width: 24,
    height: 37,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.palette.greyEDE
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
    fontSize: 16,
    lineHeight: 23,
    color: colors.palette.black933,
  } as TextStyle
})
