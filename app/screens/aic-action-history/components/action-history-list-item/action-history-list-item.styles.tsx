import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      marginVertical: 8,
      marginHorizontal: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.white
    },
    LinearGradient: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16
    },
    PaddingGap: {
      paddingTop: 7
    },

    GameBadgeMargin: {
      marginVertical: 14
    },

    RewardContainer: {
      borderWidth: 1,
      borderColor: colors.palette.brown7C,
      backgroundColor: colors.palette.whiteCF9
    },
    TournamentNameContainer: {
      backgroundColor: colors.palette.yellowDF,
      borderRadius: 100,
      paddingVertical: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      marginBottom: 12
    },
    TournamentNameText: {
      color: colors.palette.grey373,
      fontSize: 10
    },
    MediumText: {
      fontFamily: fonts.medium
    },
    WithdrawAmountContainer: {
      marginHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15
    },
    WithdrawAmountText: {
      color: colors.palette.gre7A7,
      fontSize: 12,
      flex: 1,
      fontFamily: fonts.medium
    },
    WithdrawAmountValue: {
      color: colors.palette.gre7A7,
      fontSize: 12,
      fontFamily: fonts.semibold
    },
    TotalCashbackText: {
      fontSize: 12,
      fontFamily: fonts.semibold,
      textTransform: 'capitalize',
      color: colors.palette.black,
      flex: 1
    },
    AmountText: {
      fontSize: 14,
      fontFamily: fonts.semibold,
      color: colors.palette.black
    },
    AmountTextValue: {
      fontSize: 14,
      color: colors.palette.gre7A7,
      fontFamily: fonts.medium
    },
    BottomInfoContainer: {
      backgroundColor: colors.palette.greyECF,
      paddingHorizontal: 16,
      paddingVertical: 9,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },
    BottomInfoDebit: {
      backgroundColor: colors.palette.red213
    },
    BottomRadius: {
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16
    },

    BottomAmountText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      flex: 1
    },
    BottomAmountValue: {
      color: colors.palette.green0F,
      fontSize: 14,
      fontFamily: fonts.semibold
    },
    BottomAmountValueDebit: {
      color: colors.palette.redA80
    },
    RakebackContainer: {
      marginHorizontal: 16,
      marginBottom: 8
    },
    RakebackDetailsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 4
    },
    DividerContainer: {
      overflow: 'hidden',
      height: 1,
      marginBottom: 8
    } as ViewStyle,

    DashedDivider: {
      borderStyle: 'dashed',
      borderWidth: 1,
      borderColor: colors.palette.greyD0
    } as ViewStyle
  })
