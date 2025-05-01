import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium
    } as TextStyle,
    TaxesBreakupContainer: {
      paddingHorizontal: 12,
      borderRadius: 4,
      backgroundColor: colors.palette.black2120,
      paddingVertical: 4,
      marginHorizontal: 16
    },
    TaxesItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 4
    } as ViewStyle,
    BreakupDetailTexts: {
      color: colors.palette.gre7A7,
      fontSize: 12
    },
    BreakupDetailValues: {
      color: colors.palette.gre7A7
    },

    FreeText: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium
    },

    FeeRefunded: {
      textDecorationLine: 'line-through'
    },
    WithdrawBreakupContainer: {
      marginHorizontal: 16,
      backgroundColor: colors.palette.whiteF9,
      marginTop: 16
    },
    WithdrawRequestedContainer: {
      paddingTop: 16,
      paddingBottom: 8,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.black05,
      flexDirection: 'row',
      alignItems: 'center'
    },
    WithdrawBreakupKey: {
      color: colors.palette.black18,
      fontSize: 12,
      flex: 1
    },
    WithdrawBreakupValue: {
      color: colors.palette.black18
    },
    WithdrawFeeContainer: {
      paddingVertical: 8,
      flexDirection: 'row',
      alignItems: 'flex-start'
    },
    WithdrawFeeContainerWrapper: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.black05,
      alignItems: 'flex-start',
      marginHorizontal: 16
    },
    WithdrawBreakupDetailsContainer: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.black05,
      paddingBottom: 8
    },
    TaxesContainer: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },
    TotalAmountContainer: {
      paddingVertical: 16,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },
    TotalAmountPaidText: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      flex: 1
    },
    TotalAmountPaidValueText: {
      color: colors.palette.black212,
      fontFamily: fonts.semibold
    },

    InstantWithdrawBackground: {
      position: 'absolute',
      top: -10,
      right: 0,
      flexDirection: 'row',
      alignItems: 'center'
    },
    InstantWithdrawText: {
      fontSize: 10,
      color: colors.palette.black141,
      fontFamily: fonts.medium,
      paddingLeft: 22,
      paddingRight: 8,
      paddingVertical: 4
    },

    LineThrough: {
      textDecorationLine: 'line-through'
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
      justifyContent: 'center',
      backgroundColor: colors.palette.white,
      paddingVertical: 8,
      marginHorizontal: 16,
      paddingHorizontal: 14,
      borderRadius: 8,
      // marginTop: 10,
      borderColor: colors.palette.greyE9E,
      borderWidth: 1,
      marginBottom: 4
    },
    TdsApplicableIcon: {
      marginRight: 4
    },
    TdsBonusInstantStyle: {
      marginTop: 8
    },
    TdsBonusNormalStyle: {
      marginBottom: 8
    },
    DeductionContainer: {
      paddingTop: 9,
      paddingLeft: 16,
      flexDirection: 'row'
      // alignItems:"center"
    },
    DeductionText: {
      color: colors.palette.grey909,
      fontSize: 12,
      paddingRight: 4
    },
    ToBeCalculatedText: {
      fontSize: 14,
      color: colors.palette.black212
    },
    RevertContainer: {
      flex: 1,
      paddingBottom: 50
    },
    RevertMessageContainer: {
      paddingBottom: 4
    },
    PaddingReset: {
      paddingTop: 0,
      paddingHorizontal: 0
    },
    RevertMsgText: {
      textAlign: 'center',
      fontFamily: fonts.medium,
      fontSize: 12,
      paddingVertical: 8,
      paddingHorizontal: 16,
      color: colors.palette.blue04
    },
    AicSavingStrip: {
      width: '100%'
    },
    StrikeThroughText: {
      textDecorationLine: 'line-through'
    } as TextStyle,
    GreenText: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium
    } as TextStyle
  })
