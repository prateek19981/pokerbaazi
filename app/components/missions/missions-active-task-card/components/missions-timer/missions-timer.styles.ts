import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  EndsIn: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  HighlightedText: {
    color: colors.palette.redF27,
  } as TextStyle,

  Shimmer: {
    height: 20,
    width: 150,
    borderRadius: 100,
  } as ViewStyle,
})
