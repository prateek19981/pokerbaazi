import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  CardViewContainer: {
    marginHorizontal: 17,
    marginBottom: 10,
    marginTop: 10,
    minHeight: 150
  } as ViewStyle,

  CardTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 17,
    marginHorizontal: 17,
  } as ViewStyle,

  AccountDetails: {
    color: colors.palette.grey61,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  BankLogo: {
    marginRight: 12,
    height: 24,
    width: 24
  },

  InputContainer: {
    marginTop: 0,
  } as ViewStyle,

  SubmitButtonContainer: {
    marginVertical: 20,
    marginHorizontal: 15,
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    width: '100%'
  } as ViewStyle,

  NextButtonDisabledContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.grayE3,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    width: '100%'
  } as ViewStyle,

  SubmitText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  SubmitTextDisabled: {
    fontSize: 16,
    color: colors.palette.greyA8,
    fontFamily: fonts.regular,
  } as TextStyle,

  NoteTextView: {
    flexDirection: 'row',
    // marginHorizontal: 47,
    marginTop: 24,
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 30,
  } as ViewStyle,

  NoteText: {
    color: colors.palette.grey989,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  NoteManuallyVerifyText: {
    textAlign: 'center',
    fontSize: 15,
    color: colors.palette.greyFC,
    fontFamily: fonts.regular
  } as TextStyle,

  ErrorCommentText: {
    textAlign: 'center',
    fontSize: 10,
    color: colors.palette.redD5,
    fontFamily: fonts.regular,
    marginBottom: 2
  } as TextStyle
})
