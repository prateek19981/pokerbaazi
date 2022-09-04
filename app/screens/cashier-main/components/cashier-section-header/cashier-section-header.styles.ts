import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark:boolean) => StyleSheet.create({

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
    color: colors.cardViewSectionHeaderLabelColor,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 19,
  } as TextStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: colors.cardViewSectionHeaderValueColor,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
  } as TextStyle,
})
