import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  LoginPosition: {
    marginHorizontal: 15,
  },
  Flex: {
    flex: 1,
  },
  Root: {
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,
  ScrollableContainer: {
    flexGrow: 1,
  },
  Form: {
    marginHorizontal: 15,
    marginTop: 15,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  VerifiedBankContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    borderColor: colors.palette.green22,
    borderWidth: 1,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  CardTextContainer: {
    flexDirection: 'row',
    marginTop: 17,
    marginHorizontal: 16,
    alignItems: 'center',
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

  AccountDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey61,
    marginLeft: 11,
  } as TextStyle,

  InputContainer: {
    marginTop: 8,
  } as ViewStyle,

  SubmitButtonContainer: {
    height: 50,
    marginHorizontal: 15,
    marginVertical: 20,
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SubmitText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  BankAccountDetailsContainer: {
    marginHorizontal: 16,
    marginTop: 10,
  } as ViewStyle,

  IfscView: {
    marginTop: 11,
  } as ViewStyle,

  BankNameView: {
    marginTop: 11,
    marginBottom: 21,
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

  NoteContainer: {
    marginTop: 20,
    alignItems: 'center',
  } as ViewStyle,

  NoteView: {
    flexDirection: 'row',
  } as ViewStyle,

  NoteText: {
    color: colors.palette.grey9E,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  NoteContentText: {
    color: colors.palette.redD5,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,
})
