import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ContentContainer: {
    flexGrow: 1,
  } as ViewStyle,

  Form: {
    marginHorizontal: 20,
    marginTop: 24,
  } as ViewStyle,

  mv14: {
    marginVertical: 14,
  } as ViewStyle,

  PasswordStrength: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginLeft: 10,
  } as TextStyle,

  ContainerPasswordStrenght: {
    flexDirection: 'row',
    marginHorizontal: 10,
    justifyContent: 'space-between',
  } as ViewStyle,

  ContentPasswordHeader: {
    alignSelf: 'center',
    fontSize: 18,
    fontFamily: fonts.regular,
  } as TextStyle,

  ContentPasswordSymbol: {
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  RegistrationButton: {
    marginHorizontal: 10,
    marginVertical: 18,
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
  } as ViewStyle,

  RegisterButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 50,
  } as TextStyle,

  PasswordFailureText: {
    fontSize: 12,
    color: colors.palette.grey9E,
    fontFamily: fonts.regular,
    textAlign: 'center',
    padding: 10
  } as TextStyle,

  KeyboardView: {
    flex: 1,
  } as ViewStyle,

  Loader: {
    zIndex: 100,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle
})
