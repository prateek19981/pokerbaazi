import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67,
  } as TextStyle,

  WithdrawContainer: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    borderRadius: 8,
    padding: 14,
    paddingBottom: 26,
    marginBottom: 16,
    marginHorizontal: 15,
  } as ViewStyle,

  WithdrawInput: {
    color: colors.palette.blue67,
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  WithdrawalInputBoxContainer: {
    height: 42,
    borderBottomColor: colors.palette.greyBF,
    borderBottomWidth: 1,
    marginBottom: 20,
  } as ViewStyle,

  PlaceholderText: {
    fontSize: 22,
    fontFamily: fonts.regular,
    position: 'absolute',
    alignSelf: 'center',
    left: 0,
  } as TextStyle,

  BetterInputContainer: {
    marginHorizontal: 0,
    marginBottom: 0,
  } as ViewStyle,

  RupeePrefixStaticText: {
    lineHeight: 30,
    color: colors.palette.blue04,
    fontSize: 22,
  } as TextStyle,

  SeparatorView: {
    backgroundColor: colors.palette.greyDB,
    height: 1,
    borderRadius: 2,
    marginVertical: 4,
  } as ViewStyle,

  WithdrawalButton: {
    marginTop: 10,
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    paddingVertical: 16,
    marginHorizontal: 8,
  } as ViewStyle,
  WithdrawalButtonText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  BottomArrowView: {
    paddingLeft: 20,
    paddingVertical: 10,
    paddingTop: 10,
    width: '100%',
  } as ViewStyle,

  BottonArrowTextView: {
    paddingTop: 10
  } as ViewStyle,

  ArrowText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    justifyContent: 'center',
    width: '80%',
    textAlign: 'center',
  } as TextStyle,

  WithdrawArrowView: {
    paddingLeft: '40%',
  } as ViewStyle,



})
