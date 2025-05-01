import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    AmountDetailsContainer: {
      // paddingVertical: 16,
      marginTop: 10,
      backgroundColor: colors.palette.whiteF9,
      borderRadius: 8,
      marginHorizontal: 16
    },
    PaddingVertical16: {
      paddingVertical: 16
    },
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium
    } as TextStyle,
    Padding14: { paddingVertical: 14 } as ViewStyle,
    Padding34: { paddingTop: 34 } as ViewStyle,
    FlexDirectionRow: {
      flexDirection: 'row',
      marginHorizontal: 16,
      justifyContent: 'space-between'
    },
    AmountContainer: {
      flex: 1,
      flexDirection: 'row',
      marginHorizontal: 2,
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    AmountTitle: {
      color: colors.palette.grey909,
      fontSize: 12
    },
    Amount: {
      fontSize: 20,
      fontFamily: fonts.medium,
      color: colors.palette.black212,
      marginVertical: 6
    },
    GreenAmount: { color: colors.palette.green0F } as TextStyle,
    closingBalanceContainer: { flexDirection: 'row' },
    closingBalanceText: {
      color: colors.palette.black80,
      fontSize: 11,
      fontFamily: fonts.regular,
      lineHeight: 16
    } as TextStyle,
    closingBalanceAmount: {
      color: colors.palette.black80,
      fontSize: 11,
      fontFamily: fonts.semibold,
      lineHeight: 16
    } as TextStyle,
    AccountContainer: { maxWidth: '45%', alignItems: 'flex-start', marginLeft: 5 } as ViewStyle,
    BankName: {
      overflow: 'hidden',
      marginTop: 4,
      fontSize: 14,
      color: colors.palette.black212
    },

    AccountNoContainer: {
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },
    AccountNo: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium
    },
    DashContainer: {
      flexDirection: 'row',
      overflow: 'hidden',
      marginTop: 8,
      marginBottom: 8
    } as ViewStyle,

    FlexDirectionRowBottom: {
      marginHorizontal: 16,
      justifyContent: 'space-between',
      marginTop: 8
    },
    RowCentered: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16
    } as ViewStyle,
    BreakupHeaderText: {
      color: colors.palette.grey909
    },
    Dash: {
      height: 1,
      width: 5,
      backgroundColor: colors.palette.greyD0,
      marginRight: 3
    } as ViewStyle,
    feeAmountText: {
      fontSize: 14,
      color: colors.palette.grey373,
      fontFamily: fonts.medium,
      marginEnd: 4
    } as TextStyle,
    MarginTop4: {
      marginTop: 4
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
      paddingHorizontal: 8,
      borderBottomLeftRadius: 8,
      borderBottomEndRadius: 8,
      marginTop: 8,
      flex: 1,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E
    },
    TdsApplicableIcon: {
      marginRight: 4
    },
    freeText: {
      fontSize: 14,
      color: colors.palette.green4E,
      fontFamily: fonts.semibold
    } as TextStyle,
    feeApplicableText: {
      fontSize: 12,
      color: colors.palette.greyFC,
      fontFamily: fonts.regular
    } as TextStyle,
    FeeApplicableColor: {
      color: colors.palette.black212,
      lineHeight: 15
    },

    RowContainer: {
      flexDirection: 'row'
    } as ViewStyle,
    TextContainer: {
      justifyContent: 'space-between',
      flexDirection: 'row'
    },
    TotalAmountContainer: {
      marginTop: 10,
      borderTopColor: colors.palette.black05,
      borderTopWidth: 1,
      paddingHorizontal: 16,
      paddingVertical: 16
    },
    TDSDetails: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 4,
      borderColor: colors.palette.black2120,
      borderWidth: 1,
      marginTop: 8
    },
    TDSDetailsWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    TDSDetailsText: {
      color: colors.palette.gre7A7,
      fontSize: 12
    },
    MarginBottom10: {
      marginBottom: 10
    },
    TotalAmountPaid: {
      fontSize: 14,
      fontFamily: fonts.semibold
    },
    FeeBorderBottom: {
      borderBottomColor: colors.palette.black05,
      borderBottomWidth: 1,
      paddingBottom: 5
    },
    marginTop20: {
      marginTop: 20
    },
    strikeText: {
      color: colors.palette.grayBE,
      fontFamily: fonts.regular,
      textDecorationLine: 'line-through'
    } as TextStyle,
    AlignCenter: {
      alignItems: 'center',
      marginTop: 8
    },
    TdsBonusInstantStyle: {
      marginTop: 8
    },
    MarginTopNone: {
      marginTop: 0
    },
    StrikeThroughText: {
      textDecorationLine: 'line-through'
    } as TextStyle,
    GreenText: {
      color: colors.palette.green4E,
      fontFamily: fonts.semibold
    } as TextStyle
  })
