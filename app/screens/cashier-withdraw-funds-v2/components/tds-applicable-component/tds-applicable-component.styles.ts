import { StyleSheet, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    TDSAlertRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16,
      marginTop: 16,
      borderWidth: 1,
      borderColor: colors.palette.red242,
      paddingVertical: 10,
      paddingHorizontal: 10,
      borderRadius: 8,
      backgroundColor: colors.cardViewBackgroundColor,
    },

    TdsButtonTextContainer: {
      marginLeft: 20,
      justifyContent: 'center',
      flex: 1,
    },

    CardIconOffset: {
      height: 48,
      width: 48,
    },

    TdsOtherGreyStaticText: {
      color: colors.customButtonTextColor,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.regular,
      marginBottom: 2,
    } as TextStyle,

    TdsOtherGreySubText: {
      color: colors.palette.grey646,
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.regular,
    } as TextStyle,
  })
