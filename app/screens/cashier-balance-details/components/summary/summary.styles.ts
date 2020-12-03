import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Conatiner: {
    marginTop: 8,
    marginHorizontal: 15,
    paddingHorizontal: 18,
    paddingTop: 15
  } as ViewStyle,

  FieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18
  } as ViewStyle,

  TitleText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,

  DescriptionText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3
  } as TextStyle,

  AmountText: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.medium,
    color: colors.palette.black153
  } as TextStyle
})
