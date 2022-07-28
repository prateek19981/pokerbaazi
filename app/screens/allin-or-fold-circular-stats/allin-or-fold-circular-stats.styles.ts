import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    margin: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  StatContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
    marginBottom: 9,
  } as TextStyle,

  ValueContainer: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ValueText: {
    fontFamily: fonts.bold,
    fontSize: 10,
    color: colors.palette.grey9FA,
  } as TextStyle,
})
