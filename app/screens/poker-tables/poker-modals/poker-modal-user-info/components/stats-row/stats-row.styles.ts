import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  HorizontalLine: {
    backgroundColor: colors.sideDrawerSeparatorColorV2,
    height: 0.5,
    marginHorizontal: 16
  } as ViewStyle,

  StatsRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SeparateStatView: {
    flex: 1,
    height: 61,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: 16
  } as ViewStyle,

  Separator: {
    backgroundColor: colors.sideDrawerSeparatorColorV2,
    height: 19,
    width: 0.5
  } as ViewStyle,

  PercentageText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginBottom: 4
  } as TextStyle
})
