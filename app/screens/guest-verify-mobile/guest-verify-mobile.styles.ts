import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ErrorText: {
    color: colors.palette.redAE,
    fontFamily: fonts.regular,
    fontSize: 8,
    lineHeight: 18,
  } as TextStyle,

  FormContainer: {
    justifyContent: 'center',
  } as ViewStyle,

  InputContainer: {} as ViewStyle,

  InputText: {
    position: 'absolute',
    height: 40,
    left: 32,
    fontFamily: fonts.regular,
    color: colors.palette.transparent,
    fontSize: 14,
    lineHeight: 17,
    width: '92%',
    backgroundColor: colors.palette.transparent,
  } as TextStyle,

  MiddleContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 14,

    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    //
    // elevation: 5,
  } as ViewStyle,

  NextButtonContainer: {
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 14,
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  OtpText: {
    color: colors.palette.grey90,
    fontSize: 8,
    fontFamily: fonts.regular,
    lineHeight: 18,
  } as TextStyle,

  PrefixText: {
    height: 40,
    borderColor: colors.palette.grey36,
    borderBottomWidth: 1,
    fontFamily: fonts.regular,
    color: colors.palette.grey36,
    fontSize: 14,
    lineHeight: 17,
    width: 32,
  } as TextStyle,

  ScrollViewStyle: {
    flexGrow: 1,
  } as ViewStyle,

  ViewInput: {
    height: 40,
    color: colors.palette.grey36,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    borderColor: colors.palette.grey36,
    borderBottomWidth: 1,

  } as TextStyle,

  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1,
  },
  KeyboardView: {
    flex: 1
  },

  ErrorTextForTextInput: {
    marginHorizontal: 10,
    marginTop: 5,
    fontSize: 10,
    color: colors.palette.redFF,
  } as TextStyle,

  TextInput: {
    height: 60,
    backgroundColor: colors.palette.transparent,
    fontSize: 14,
  },
})
