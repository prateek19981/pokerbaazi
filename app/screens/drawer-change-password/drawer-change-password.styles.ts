import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Loader: {
    zIndex: 100,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  KeyboardView: {
    flex: 1
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1
  } as ViewStyle,

  Form: {
    paddingHorizontal: 10,
    marginHorizontal: 20,
    marginTop: 24
  } as ViewStyle,

  mv14: {
    marginVertical: 14
  } as ViewStyle,

  PasswordStrength: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginLeft: 10
  } as TextStyle,

  ContainerPasswordStrengh: {
    flexDirection: 'row',
    marginHorizontal: 10,
    justifyContent: 'space-between'
  } as ViewStyle,

  ContentPasswordHeader: {
    alignSelf: 'center',
    fontSize: 18,
    fontFamily: fonts.regular
  } as TextStyle,

  ContentPasswordSymbol: {
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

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
