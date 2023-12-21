import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  HorizontalLine: {
    borderColor: colors.palette.grey,
    borderBottomWidth: 0.5,
    height: 1,
    top: 61.5
  } as ViewStyle,

  SecondRowStatView: {
    height: 122,
    borderColor: colors.palette.grey,
    borderBottomWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexWrap: 'wrap',
  } as ViewStyle,

  SeparateStatView: {
    width: '20%',
    height: 61,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Separator: {
    backgroundColor: colors.palette.grey,
    height: 19,
    width: 0.5,
  } as ViewStyle,

  PercentageText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 15,
    fontFamily: fonts.medium,
    marginBottom: 4,
  } as TextStyle,
})
