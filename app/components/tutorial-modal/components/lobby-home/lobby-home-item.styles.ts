import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Base: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    backgroundColor: colors.palette.transparent,
    // backgroundColor: colors.palette.red,
  } as ViewStyle,
  TopIndicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginLeft: 38,
    marginVertical: 20,
    paddingTop: 200
  } as ViewStyle,

  ArrowText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  CashierText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginTop: -10,
    marginLeft: -5
  } as TextStyle,
})
