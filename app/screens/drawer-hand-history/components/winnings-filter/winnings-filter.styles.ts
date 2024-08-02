import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    marginVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  WinningsText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    letterSpacing: 0.048
  } as TextStyle,

  Switch: {
    height: 24,
    width: 49
  } as ViewStyle,

  Thumb: {
    height: 20,
    width: 20
  } as ViewStyle
})
