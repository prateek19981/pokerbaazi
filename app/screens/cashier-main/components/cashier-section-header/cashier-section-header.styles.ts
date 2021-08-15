import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  SectionHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

  CashBalanceTitle: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  StaticText: {
    color: colors.palette.black27,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 19,
  } as TextStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
  } as TextStyle,
})
