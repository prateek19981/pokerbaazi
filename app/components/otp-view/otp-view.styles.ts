import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: Record<string, Record<string, string>>, isDark: boolean): {
  TextOutput: TextStyle
  OutputView: ViewStyle
  ErrorText: TextStyle
  BoxView: ViewStyle
  HiddenTextInputContainer: ViewStyle
  OutputText: TextStyle
  ContainerView: ViewStyle
  NumberView: ViewStyle
  TextInput: TextStyle
} => StyleSheet.create({
  // OTP Component Styling
  NumberView: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20
  } as ViewStyle,

  HiddenTextInputContainer: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    top: 0,
    width: '100%',
    height: 32,
    color: colors.palette.green00,
    lineHeight: 1,
    fontSize: 1,
    zIndex: 100
  } as ViewStyle,

  TextInput: {
    flex: 1,
    marginHorizontal: 24,
    fontSize: 1,
    lineHeight: 0,
    backgroundColor: colors.palette.transparent,
    color: colors.palette.transparent
  } as TextStyle,

  ContainerView: {
    flexDirection: 'row'
  } as ViewStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  } as TextStyle,

  OutputView: {
    height: 32,
    width: 36,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderColor: isDark ? colors.palette.grey21 : colors.palette.greyBF,
    borderBottomWidth: 1,
    justifyContent: 'center'
  } as ViewStyle,

  BoxView: {
    height: 32,
    width: 36,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderColor: isDark ? colors.palette.grey21 : colors.palette.greyBF,
    borderWidth: 1,
    justifyContent: 'center'
  } as ViewStyle,

  OutputText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    fontSize: 20,
    textAlign: 'center'
  } as TextStyle,

  ErrorText: {
    color: colors.palette.redAE,
    fontSize: 10,
    fontFamily: fonts.regular,
    alignSelf: 'center',
    textAlign: 'center',
    marginTop: 8
  } as TextStyle
})
