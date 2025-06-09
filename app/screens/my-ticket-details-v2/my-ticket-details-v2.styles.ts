import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorGuest
  } as ViewStyle,

  HeaderText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 24,
    letterSpacing: 0.5
  } as TextStyle

})