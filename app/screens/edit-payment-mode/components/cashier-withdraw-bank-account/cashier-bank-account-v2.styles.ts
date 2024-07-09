import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      paddingHorizontal: 10,
      paddingBottom: 20,
    } as ViewStyle,

    CardViewContainer: {
      marginHorizontal: 17,
      marginBottom: 10,
      marginTop: 10,
    } as ViewStyle,

    CardTextContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: 15,
      marginHorizontal: 15,
    } as ViewStyle,
    SuccessContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 15,
      marginHorizontal: 15,
    } as ViewStyle,
    Title: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 24,
    } as TextStyle,
    SecureAccountNumber: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 8,
      fontFamily: fonts.medium,
    } as TextStyle,
    BankNameText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.regular,
      marginTop: 5,
    } as TextStyle,

    AccountDetails: {
      color: colors.palette.grey61,
      fontSize: 12,
      fontFamily: fonts.regular,
    } as TextStyle,

    BankLogo: {
      marginRight: 12,
      height: 24,
      width: 24,
    },

    InputContainer: {
      marginTop: 0,
      marginHorizontal: 8,
    } as ViewStyle,

    SubmitButtonContainer: {
      marginVertical: 20,
      marginHorizontal: 15,
    } as ViewStyle,

    NextButtonContainer: {
      borderRadius: 5,
      height: 50,
      backgroundColor: colors.palette.blueF7,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 0,
      width: '100%',
    } as ViewStyle,

    NextButtonDisabledContainer: {
      backgroundColor: colors.palette.grayE3,
    } as ViewStyle,

    SubmitText: {
      fontSize: 16,
      fontFamily: fonts.regular,
      color: colors.palette.white,
    } as TextStyle,

    SubmitTextDisabled: {
      color: colors.palette.greyA8,
    } as TextStyle,

    NoteTextView: {
      flexDirection: 'row',
      marginTop: 24,
      justifyContent: 'center',
      alignSelf: 'center',
      paddingHorizontal: 30,
    } as ViewStyle,

    NoteText: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.regular,
      paddingLeft: 10,
    } as TextStyle,

    NoteManuallyVerifyText: {
      textAlign: 'center',
      fontSize: 15,
      color: colors.palette.greyFC,
      fontFamily: fonts.regular,
      marginTop: 10,
    } as TextStyle,

    ErrorCommentText: {
      textAlign: 'center',
      fontSize: 10,
      color: colors.palette.redD5,
      fontFamily: fonts.regular,
      marginBottom: 2,
    } as TextStyle,
    CheckBoxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 15,
      marginVertical: 5,
      paddingHorizontal: 15,
    } as ViewStyle,

    Checkbox: {
      marginLeft: 0,
      padding: 0,
      paddingRight: 0,
      marginRight: 5,
    } as TextStyle,

    CheckboxText: {
      color: colors.palette.grey909,
      fontSize: 12,
      fontFamily: fonts.regular,
    } as TextStyle,
    PlaceholderStyle: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 10,
      marginHorizontal: 10,
    },
    ErrorPlaceholderStyle: {
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 12,
      marginHorizontal: 10,
      color: colors.palette.redD5,
    },
    BetterInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.white0E9 : colors.palette.grey54F,
      borderRadius: 8,
      paddingHorizontal: 10,
    },
    ErrorInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: colors.palette.redD5,
      borderRadius: 8,
      paddingHorizontal: 10,
    },
    ErrorTextStyle: {
      marginTop: 12,
      color: colors.palette.redD5,
      height: 50,
      marginLeft: 0,
    },
    RowDirection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    } as TextStyle,
    EditText: {
      fontFamily: fonts.medium,
      color: colors.palette.lightblue,
    },
    NoteContainer: {
      flexDirection: 'row',
      backgroundColor: colors.palette.pinkE5,
      alignItems: 'center',
      padding: 10,
      paddingHorizontal: 15,
      marginTop: -12,
      marginHorizontal: 17,
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
    },
    ErrorNoteText: {
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.regular,
      paddingLeft: 10,
    },
    LabelText: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.greyB3,
      textAlign: 'left',
    } as TextStyle,

    ValueText: {
      fontSize: 16,
      fontFamily: fonts.regular,
      color: colors.palette.black212,
      textAlign: 'left',
    } as TextStyle,
    BankDetailItem: {
      paddingVertical: 8,
    } as ViewStyle,
    VerifyIcon: {
      marginBottom: -3,
    },
  })
