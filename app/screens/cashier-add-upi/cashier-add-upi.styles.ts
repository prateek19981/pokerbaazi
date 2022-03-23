import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddAmountContainer: {
    height: 50,
    backgroundColor: colors.screenBackgroundColorLow,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
  } as ViewStyle,

  Form: {
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 14,
    paddingTop: 16
  } as ViewStyle,

  PlaceholderStyle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 24
  } as TextStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 20,
  } as TextStyle,

  Button: {
    marginHorizontal: 10,
    marginTop: 18,
    marginBottom: 22,
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
  } as ViewStyle,
})
