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
      height: 28,
      width: 24,
      marginRight: 8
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
    },

    InfoDetails: {
      marginTop: 6,
      marginBottom: 10
    },

    InfoDetailsRow: {
      marginVertical: 10
    },

    InfoDetailsTitle: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.black212
    }
  })
