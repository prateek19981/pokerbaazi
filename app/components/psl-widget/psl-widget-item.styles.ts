import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ItemContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    overflow: 'hidden'
  } as ViewStyle,

  Heading: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    color: colors.palette.blue04,
    marginBottom: 16
  } as TextStyle
})
