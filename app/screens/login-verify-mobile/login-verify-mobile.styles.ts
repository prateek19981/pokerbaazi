import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  ErrorText: {
    color: Color.RED_AE,
    fontSize: 8,
    lineHeight: 18,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  FormContainer: {
    justifyContent: 'center',
  } as ViewStyle,

  InputContainer: {} as ViewStyle,

  InputText: {
    position: 'absolute',
    height: 40,
    left: 32,
    color: Color.TRANSPARENT,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: 'FiraSans-Regular',
    width: '92%',
    backgroundColor: Color.TRANSPARENT,
  } as TextStyle,

  MiddleContainer: {
    backgroundColor: Color.WHITE,
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 13,
  } as ViewStyle,

  NextButtonContainer: {
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 14,
    borderRadius: 5,
    height: 50,
    backgroundColor: Color.BLUE_04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  OtpText: {
    color: Color.GREY_90,
    fontSize: 8,
    lineHeight: 18,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  PrefixText: {
    height: 40,
    borderColor: Color.GREY_36,
    borderBottomWidth: 1,
    color: Color.GREY_36,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: 'FiraSans-Regular',
    width: 32,
  } as TextStyle,

  ScrollViewStyle: {
    flexGrow: 1
  } as ViewStyle,

  ViewInput: {
    height: 40,
    color: Color.GREY_36,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: 'FiraSans-Regular',
    borderColor: Color.GREY_36,
    borderBottomWidth: 1,

  } as TextStyle,

  Wrapper: {
    backgroundColor: Color.WHITE,
    flex: 1,
  } as ViewStyle,

  headerContainer: {
    elevation: 100,
    zIndex: 1010,
  },

  scrollContainer: {
    flexGrow: 1
  }
})
