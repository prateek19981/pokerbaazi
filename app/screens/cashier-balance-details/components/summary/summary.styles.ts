import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  CardViewContainer: {
    marginTop: 8,
    marginHorizontal: 15,
    paddingHorizontal: 18,
    paddingTop: 15,
    backgroundColor: colors.cardViewBackgroundColor,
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
    color: colors.cardViewPrimaryLabelColor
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
    color: colors.cardViewPrimaryLabelColor
  } as TextStyle
})
