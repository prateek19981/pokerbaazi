import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end',
      overflow: 'hidden'
    },

    InfoDetailsContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingBottom: 24
    },

    InfoHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      borderBottomColor: colors.palette.greyE9E,
      borderBottomWidth: 1,
      paddingHorizontal: 16,
      paddingBottom: 30,
      paddingTop: 30,
      marginBottom: 8
    },

    LogoIcon: {
      height: 16,
      width: 14,
      marginRight: 8
    },
    InfoTitle: {
      fontSize: 18,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      marginLeft: 16
    },

    ButtonStyle: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      marginHorizontal: 16,
      backgroundColor: colors.palette.gold2E,
      marginTop: 8
    },

    ButtonTextStyle: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    },

    CancelButtonTextStyle: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium
    },

    InfoDetails: {
      marginVertical: 8,
      borderRadius: 12,
      backgroundColor: colors.palette.whiteF3,
      padding: 12,
      marginHorizontal: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },

    HeaderBg: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: 160,
      height: 80
    },

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    InfoText: { color: colors.palette.grey373, fontSize: 12, lineHeight: 18, fontFamily: fonts.semibold },
    InfoSubText: { color: colors.palette.gre7A7, fontSize: 10, marginTop: 4, fontFamily: fonts.medium },
    BoldText: { color: colors.palette.gre7A7, fontSize: 10, marginTop: 8, fontFamily: fonts.bold },
    CountText: { color: colors.palette.orange61, fontSize: 12, lineHeight: 18, fontFamily: fonts.semibold },
    RedText: { color: colors.palette.redAE3 },
    GreyText: { color: colors.palette.grey373 },
    HeaderIcon: {
      width: 40,
      height: 40
    }
  })
