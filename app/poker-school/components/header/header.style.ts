import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 34,
    paddingBottom: 16,
    alignItems: 'center',
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 18,
    lineHeight: 26,
    fontFamily: fonts.bold
  } as ViewStyle,

  ViewAll: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: -0.25,
    color: colors.palette.blue2D
  } as TextStyle,

})
