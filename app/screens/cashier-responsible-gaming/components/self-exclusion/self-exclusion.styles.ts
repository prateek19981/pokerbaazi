import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  CardView: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 20,
    marginHorizontal: 15,
    marginTop: 11
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  PickerStyle: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
    color: colors.palette.black00
  } as TextStyle,

  InputContainerText: {
    // borderWidth:1, borderColor: 'red',
  } as ViewStyle,

  InputContainerStyle: {
    // borderWidth:1, borderColor: 'red',
    margin: 0,
  } as ViewStyle,

  Button: {
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: 28,
    marginBottom: 13
  } as ViewStyle,

  ButtonDisabled: {
    backgroundColor: isDark ? colors.palette.grey3B : colors.palette.greyB3,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: 28,
    marginBottom: 13
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 23,
    color: colors.palette.white
  } as TextStyle,

  FooterText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.greyB3,
    textAlign: 'center'
  } as TextStyle,

  TermsText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.red56,
    textAlign: 'center'
  } as TextStyle,

  ViewContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 5,
    marginBottom: 1
  } as ViewStyle,

  InputStyle: {
    borderWidth: 1,
    borderColor: colors.palette.transparent,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  PlaceholderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  InputAndroidContainer: {
    borderWidth: 1,
    borderColor: colors.palette.transparent
  } as ViewStyle,

  InputAndroidPicker: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.darkGrey,
    marginBottom: 0,
    // borderBottomWidth: 1,
    // borderBottomColor: colors.palette.greyDB,
    height: 24
  } as TextStyle,

  DescriptionText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    lineHeight: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey90,
    minHeight: 12
  } as TextStyle,

  BottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
  } as ViewStyle,

  CancelButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.greyFC,
  } as ViewStyle,

  CancelText: {
    color: colors.palette.greyFC
  } as TextStyle,

})
