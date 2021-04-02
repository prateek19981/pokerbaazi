import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Form: {
    marginHorizontal: 15,
    marginTop: 15,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    shadowColor: colors.palette.shadowColor,
  } as ViewStyle,

  CardTextContainer: {
    flexDirection: 'row',
    marginTop: 17,
    marginHorizontal: 16,
    alignItems: 'center',
  } as ViewStyle,

  AccountDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey61,
    marginLeft: 11,
  } as TextStyle,

  InputContainer: {
    marginTop: 8,
  } as ViewStyle,

  LoginPosition: {
    marginTop: 25,
    marginHorizontal: 15,
  },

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
  } as ViewStyle,

  SubmitText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  NoteTextView: {
    flexDirection: 'row',
    marginHorizontal: 47,
    marginTop: 24,
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 30,
  } as ViewStyle,

  NoteText: {
    color: colors.palette.grey9E,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  UnderProcessPanCardView: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    height: 66,
    borderColor: colors.palette.goldFB,
    borderWidth: 1,
    shadowColor: colors.palette.shadowColor,
  } as ViewStyle,

  UnderProcessVerifiedContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 16,
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  PanIconTextView: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  PanTextView: {
    lineHeight: 24,
    marginLeft: 11,
  } as ViewStyle,

  PanTextOne: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey61,
  } as TextStyle,

  PanTextTwo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  VerifiedBankContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    borderColor: colors.palette.green22,
    borderWidth: 1,
  } as ViewStyle,

  VerifyCardTextContainer: {
    flexDirection: 'row',
    marginTop: 17,
    marginHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  VerifyCardTextView: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  BankAccountDetailsContainer: {
    marginHorizontal: 16,
    marginTop: 10,
  } as ViewStyle,

  BankAccountDetailsTextOne: {
    color: colors.palette.greyB3,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  BankAccountDetailsTextTwo: {
    color: colors.palette.grey61,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginTop: 3,
  } as TextStyle,

  IfscView: {
    marginTop: 11,
  } as ViewStyle,

  BankNameView: {
    marginTop: 11,
    marginBottom: 21,
  } as ViewStyle,

  NoteContainer: {
    marginTop: 20,
    alignItems: 'center',
  } as ViewStyle,

  NoteView: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NoteContentText: {
    color: colors.palette.redD5,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

})
