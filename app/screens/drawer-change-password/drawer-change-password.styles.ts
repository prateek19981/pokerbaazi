import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Loader: {
    zIndex: 100,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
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

  ContentContainer: {
    flexGrow: 1
  } as ViewStyle,

  Form: {
    paddingHorizontal: 10,
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  InputContainer: {
    marginTop: 30
  } as ViewStyle,

  mv14: {
    marginVertical: 14
  } as ViewStyle,

  ChangeButtonContainer: {
    marginVertical: 18,
    paddingLeft: 10,
    paddingRight: 6
  } as ViewStyle,

  ChangeButton: {
    paddingTop: 9,
    paddingBottom: 8,
    backgroundColor: colors.palette.blue04,
    borderRadius: 5
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  PasswordFailureText: {
    fontSize: 12,
    color: colors.palette.grey9E,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 25,
    marginHorizontal: 19
  } as TextStyle
})
