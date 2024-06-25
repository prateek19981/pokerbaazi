import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    DepositTimerContainer: {
      backgroundColor: colors.palette.whiteED,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 8,
    },

    DepositTimerText: {
      color: colors.palette.redF27,
      marginLeft: 4,
    },
    BankDetailsContainer: {
      backgroundColor: colors.palette.greyF2,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 8,
      width: '100%',
    },
    BankDetailSeparator: {
      width: 1,
      height: 24,
      borderRadius: 20,
      backgroundColor: colors.palette.greyE9E,
      marginHorizontal: 5,
    },
    BankDetailsSubText: {
      fontSize: 11,
      color: colors.palette.black80,
    },
    BankDetailsSubTextRight: {
      fontSize: 11,
      color: colors.palette.black80,
      flex: 1,
      textAlign: 'right',
    },
    FontMedium: {
      fontFamily: fonts.medium,
    },

    BreakupContainer: {
      marginHorizontal: 16,
      marginTop: 16,
      backgroundColor: colors.palette.whiteF9,
      borderRadius: 8,
      paddingTop: 5,
    },
    FailedTextContainer: {
      backgroundColor: colors.palette.pink252,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 8,
    },
    FailedText: {
      color: colors.palette.grey373,
      fontSize: 12,
      lineHeight: 18,
      flex: 1,
    },

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    TransactionId: {
      fontSize: 12,
      fontFamily: fonts.medium,
      color: colors.palette.grey373,
      marginRight: 4,
      flex: 1,
    },

    DottedLine: {
      color: colors.palette.greyD0,
      fontSize: 20,
      opacity: 0.5,
      marginTop: -7,
    },

    CopiedText: {
      color: colors.palette.gre7A7,
      fontSize: 12,
      marginLeft: 4,
    },

    TransactionStatusBreakupContainer: {
      marginHorizontal: 16,
    },

    InstantWithdrawMessageContainer: {
      backgroundColor: colors.palette.orange248,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      marginHorizontal: 16,
      marginVertical: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },
    WithdrawMessageText: {
      color: colors.palette.grey373,
      fontSize: 12,
      flex: 1
    },
    WithdrawFeeRefundContainer: {
      backgroundColor: colors.palette.greenED,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      marginHorizontal: 16
    },

    Timer: {
      borderWidth: 1,
      borderRadius: 8,
      borderColor: colors.palette.redF27,
      backgroundColor: colors.palette.redFFF,
      paddingVertical: 5,
      marginLeft: 16,
      width: 69,
      justifyContent: 'center',
      alignItems: 'center'
    },

    StandardWithdrawTimer: {
      borderWidth: 1,
      borderRadius: 8,
      borderColor: colors.palette.redF27,
      backgroundColor: colors.palette.redFFF,
      paddingVertical: 5,
      marginLeft: 16,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 13
    },

    TimerText: {
      color: colors.palette.redF27,
      fontSize: 12
    },

    TdsText: {
      color: colors.palette.black80,
      fontSize: 10,
      flex: 1,
      lineHeight: 15
    },
    TdsApplicable: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: "center",
      backgroundColor: colors.palette.white,
      paddingVertical: 8,
      marginHorizontal: 16,
      paddingHorizontal: 14,
      borderRadius: 8,
      borderColor: colors.palette.greyE9E,
      borderWidth: 1,
      marginBottom: 4,
    },
    TdsApplicableIcon: {
      marginRight: 4,
    },
    DeductionContainer: {
      paddingTop: 9,
      paddingLeft: 16,
      flexDirection: "row",
    },
    DeductionText: {
      color: colors.palette.grey909,
      fontSize: 12,
      paddingRight: 4
    },
    ToBeCalculatedText: {
      fontSize: 14,
      color: colors.palette.black212,
    },
    RevertContainer: {
      flex: 1,
      paddingBottom: 50,
    },
    RevertMessageContainer: {
      paddingBottom: 4,
    },
    PaddingReset: {
      paddingTop: 0,
      paddingHorizontal: 0,
    },
    RevertMsgText: {
      textAlign: "center",
      fontFamily: fonts.medium,
      fontSize: 12,
      paddingVertical: 8,
      paddingHorizontal: 16,
      color: colors.palette.blue04,
    },
    BottomCTAContainer: {
      paddingHorizontal: 8,
      paddingTop: 16,
      paddingBottom: 50,
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      borderRadius: 0
    },
    InvoiceButton: {
      flex: 1,
      borderColor: colors.palette.blue67,
      borderWidth: 1,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 8,
      minHeight: 48
    },
    RepeatButton: {
      flex: 1,
      backgroundColor: colors.palette.blue67,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      minHeight: 48
    },
    Gap: {
      width: 16
    },
    InvoiceText: {
      color: colors.palette.blue67,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    RepeatText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    UtrIdContainer: {
      marginTop: 16,
      borderTopWidth: 1,
      borderTopColor: colors.palette.greyF2,
    }
  })
