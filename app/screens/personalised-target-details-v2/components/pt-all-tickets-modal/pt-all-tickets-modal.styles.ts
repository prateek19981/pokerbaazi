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
      paddingBottom: 24
    },

    InfoIcon: {
      height: 40,
      width: 40,
      marginRight: 8
    },

    IconContainer: {
      width: 40,
      height: 40,
      marginRight: 16,
      alignItems: 'center'
    },

    CoinsIcon: {
      width: 24,
      height: 24,
      marginRight: 8
    },

    HandsIcon: {
      width: 28,
      height: 38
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
      color: colors.palette.gre7A7,
      marginTop: 2
    },

    Flex1: {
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
      marginTop: 10,
      marginBottom: 10
    },

    InfoDetailsRow: {
      marginVertical: 10,
      flexDirection: 'row',
      alignItems: 'center'
    },

    InfoDetailsTitle: {
      fontSize: 14,
      lineHeight: 19,
      color: colors.palette.black212,
      textDecorationLine: 'underline'
    },
  })
