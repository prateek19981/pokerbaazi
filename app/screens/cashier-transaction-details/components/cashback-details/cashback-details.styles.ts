import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    CashbackContainer: {
      borderTopWidth: 1,
      borderColor: colors.palette.greyF2,
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 16,
    } as ViewStyle,

    CoinsMadeContainer: {
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.whiteF4,
      paddingVertical: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
    },

    CashbackDetailsContainer: {
      borderRadius: 8,
      backgroundColor: colors.palette.whiteF9,
      marginTop: 16,
    },

    CashbackRowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
    } as ViewStyle,

    CashbackSeparator: {
      height: 1,
      marginHorizontal: 16,
      backgroundColor: colors.palette.black05,
    },

    NetCashbackSeparator: {
      height: 1,
      backgroundColor: colors.palette.black05,
    },

    CashbackDashedSeparator: {
      color: colors.palette.black10,
      marginHorizontal: 16,
    },

    CoinsMadeTitle: {
      fontSize: 14,
      color: colors.palette.black212,
    },

    CoinsMadeValue: {
      fontSize: 16,
      color: colors.palette.black212,
      fontFamily: fonts.medium,
    } as TextStyle,

    Title: {
      fontSize: 12,
      color: colors.palette.black212,
    } as TextStyle,

    Value: {
      fontSize: 14,
      color: colors.palette.black212,
    } as TextStyle,

    NetTitle: {
      fontFamily: fonts.medium,
      color: colors.palette.black212,
      fontSize: 14,
    } as TextStyle,

    NetValue: {
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      fontSize: 14,
    } as TextStyle,

    DeductionValue: {
      fontSize: 14,
      lineHeight: 16.8,
      color: colors.palette.black80,
      fontFamily: fonts.medium,
      marginTop: 4,
    } as TextStyle,

    MarginTop: {
      marginTop: -7,
    } as ViewStyle,

    BonusRewardDetailsContainer: {
      borderRadius: 8,
      marginHorizontal: 16,
      borderWidth: 0.5,
      borderColor: colors.palette.yellow46,
      backgroundColor: colors.palette.yellowF3,
    },

    RAFDetails: {
      color: colors.palette.grey373,
      lineHeight: 18,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center'
    },

    BonusRewardDetails: {
      padding: 16,
      alignItems: 'center',
    },
    Separator: {
      marginTop: 24,
      backgroundColor: colors.palette.greyF2,
      height: 1,
      width: '100%',
    },

  })
