import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
  } as ViewStyle,

  CardView: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 20,
    marginHorizontal: 15,
    marginTop: 11
  } as ViewStyle,

  CView: {
    // flex: 1,
    // paddingHorizontal: 14,
    // paddingTop: 10,
    // paddingBottom: 20,
    // marginHorizontal: 15,
    // marginTop: 11
  } as ViewStyle,

  PickerStyle: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
    color: colors.palette.black00
  } as TextStyle,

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

  DisableButton: {
    opacity: 0.7,
    backgroundColor: colors.palette.greyDB,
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
  } as ViewStyle,

  ViewContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 5,
    marginBottom: 1
  } as ViewStyle,

  InputAndroidPicker: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.darkGrey,
    marginBottom: 0,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.black27 : colors.palette.greyDB
  } as TextStyle,

  PlaceholderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  BottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.black27 : colors.palette.greyDB,
  } as ViewStyle,

  InputAndroidContainer: {
    borderWidth: 1,
    borderColor: colors.palette.transparent
  } as ViewStyle,
})
