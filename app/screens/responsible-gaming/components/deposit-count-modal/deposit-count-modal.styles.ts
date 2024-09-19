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
      width: '100%'
    },

    InfoIcon: {
      height: 40,
      width: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.palette.blue67
    },

    InfoIconText: {
      fontSize: 18,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.blue67
    },

    InfoTitle: {
      fontSize: 18,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.black212
    },

    InfoBody: {
      padding: 12,
      borderRadius: 6,
      backgroundColor: colors.palette.grey4FA,
      marginVertical: 20
    },

    InfoSubTitle: {
      fontSize: 14,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      marginBottom: 4
    },

    InfoDescription: {
      fontSize: 12,
      lineHeight: 16,
      color: colors.palette.gre7A7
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
    }
  })
