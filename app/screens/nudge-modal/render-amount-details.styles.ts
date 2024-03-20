import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    AmountDetailsContainer: {
      paddingVertical: 16,
      marginTop: 10,
      backgroundColor: colors.palette.whiteF9,
      borderRadius: 8,
      marginHorizontal: 16
    },

    Padding14: { paddingVertical: 14 } as ViewStyle,
    Padding34: { paddingVertical: 34 } as ViewStyle,
    FlexDirectionRow: {
      flexDirection: 'row',
      marginHorizontal: 16,
      justifyContent: 'space-between',
    },
    AmountContainer: {
      flex: 1,
      flexDirection: 'row',
      marginHorizontal: 2,
      alignItems: "center",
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
      marginVertical: 6,
    },
    GreenAmount: { color: colors.palette.green0F, } as TextStyle,
    closingBalanceContainer: { flexDirection: 'row' },
    closingBalanceText: {
      color: colors.palette.black80,
      fontSize: 11,
      fontFamily: fonts.regular,
      lineHeight: 16,
    } as TextStyle,
    closingBalanceAmount: {
      color: colors.palette.black80,
      fontSize: 11,
      fontFamily: fonts.semibold,
      lineHeight: 16,
    } as TextStyle,
    AccountContainer: { alignItems: 'flex-start' } as ViewStyle,
    BankName: {
      marginTop: 4,
      fontSize: 14,
      color: colors.palette.black212,
    },

    AccountNoContainer: {
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    AccountNo: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      // textAlign: 'center',
    },
    DashContainer: {
      flexDirection: 'row',
      overflow: 'hidden',
      marginTop: 8,
      marginBottom: 8
    } as ViewStyle,

    FlexDirectionRowBottom: {
      flexDirection: 'row',
      marginHorizontal: 16,
      justifyContent: 'space-between',
      marginTop: 8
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
    freeText: {
      fontSize: 14,
      color: colors.palette.green4E,
      fontFamily: fonts.semibold,
    } as TextStyle,
    feeApplicableText: {
      fontSize: 12,
      color: colors.palette.greyFC,
      fontFamily: fonts.regular,
      marginTop: 4
    } as TextStyle,

    rowContainer: {
      flexDirection: 'row'
    }as ViewStyle,

    strikeText: {
      color: colors.palette.grayBE,
      fontFamily: fonts.regular,

      textDecorationLine: 'line-through',
    } as TextStyle,

  })
