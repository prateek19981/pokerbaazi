import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end'
    },

    InfoDetailsContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingHorizontal: 16,
      paddingVertical: 24
    },

    InfoHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      borderBottomColor: colors.palette.greyE9E,
      borderBottomWidth: 1,
      paddingBottom: 20
    },

    InfoIcon: {
      height: 34,
      width: 40,
      marginRight: 16
    },

    IconContainer: {
      width: 70,
      height: 70,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8
    },

    PTArrowIcon: {
      height: 60,
      width: 60
    },

    HandCoinIcon: {
      height: 44,
      width: 44
    },

    CashMoneyIcon: {
      height: 54,
      width: 54
    },

    InfoTitle: {
      fontSize: 18,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.black212
    },

    InfoSubTitle: {
      fontSize: 12,
      lineHeight: 16,
      color: colors.palette.black212,
      flex: 1
    },

    ButtonStyle: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      backgroundColor: colors.palette.blue04
    },

    ButtonTextStyle: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    },

    InfoDetails: {
      marginTop: 6,
      marginBottom: 20
    },

    InfoDetailsRow: {
      marginVertical: 5,
      flexDirection: 'row',
      alignItems: 'center'
    },

    InfoDetailsTitle: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.black212
    },
  })
