import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  FooterText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    marginHorizontal: 24,
    includeFontPadding: false
  } as TextStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
    includeFontPadding: false
  } as TextStyle,

  ContentText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    marginVertical: 20,
    marginHorizontal: 24,
    includeFontPadding: false
  } as TextStyle,
})
