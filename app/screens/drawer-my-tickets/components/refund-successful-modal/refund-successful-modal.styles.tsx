import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end'
    },

    RefundSuccessMainContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingVertical: 24,
      paddingHorizontal: 16,
      flexDirection: 'column',
      alignItems: 'center'
    },
    RefundSuccessTopContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 28,
      gap: 16
    },

    SuccessTickIcon: {
      height: 44,
      width: 44
    },

    RefundSuccessText: {
      color: colors.palette.black212,
      textAlign: 'center',
      fontFamily: fonts.semibold,
      fontSize: 18,
      lineHeight: 24,
      letterSpacing: 0.09
    },
    RefundSuccessBottomContainer: {
      flexDirection: 'row'
    },

    ButtonStyle: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      padding: 10,
      flex: 1,
      backgroundColor: colors.palette.blue04
    },

    ButtonTextStyle: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    }
  })