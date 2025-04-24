import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ConfirmRefund: {
      marginVertical: 16,
      padding: 12,
      backgroundColor: colors.palette.blueF4,
      borderRadius: 8
    },
    ConfirmRefundSub1Container: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    },

    ConfirmRefundTitle: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 16,
      lineHeight: 20
    },
    ConfirmRefundTicketBuyInAmount: {
      color: colors.palette.green0F,
      fontFamily: fonts.bold,
      fontSize: 16,
      lineHeight: 20,
      letterSpacing: 0.08
    },

    ConfirmRefundSub2Container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 4
    },

    ConfirmRefundDateTime: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 16,
      letterSpacing: 0.04
    },
    ConfirmRefundClosingBal: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 16,
      letterSpacing: 0.04
    }
  })
