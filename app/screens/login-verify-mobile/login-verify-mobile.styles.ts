import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({
  ErrorText: {
    color: palette.red_AE,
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
    color: palette.transparent,
    fontSize: 14,
    lineHeight: 17,
    width: '92%',
    backgroundColor: palette.transparent,
  } as TextStyle,

  MiddleContainer: {
    backgroundColor: palette.white,
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 14,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  } as ViewStyle,

  NextButtonContainer: {
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 14,
    borderRadius: 5,
    height: 50,
    backgroundColor: palette.blue_04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    color: palette.white,
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  OtpText: {
    color: palette.grey_90,
    fontSize: 8,
    lineHeight: 18,
  } as TextStyle,

  PrefixText: {
    height: 40,
    borderColor: palette.grey_36,
    borderBottomWidth: 1,
    color: palette.grey_36,
    fontSize: 14,
    lineHeight: 17,
    width: 32,
  } as TextStyle,

  ScrollViewStyle: {
    flexGrow: 1
  } as ViewStyle,

  ViewInput: {
    height: 40,
    color: palette.grey_36,
    fontSize: 14,
    lineHeight: 17,
    borderColor: palette.grey_36,
    borderBottomWidth: 1,

  } as TextStyle,

  Wrapper: {
    backgroundColor: palette.white,
    flex: 1,
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1
  },

  ErrorTextForTextInput: {
    marginHorizontal: 10,
    marginTop: 5,
    fontSize: 10,
    color: palette.red_FF,
  } as TextStyle,

  TextInput: {
    height: 60,
    backgroundColor: palette.transparent,
    fontSize: 14,
  },
})
