import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ProgressButtonContainer: {
      marginHorizontal: 32,
      marginVertical: 16,
      paddingVertical: 12,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 4,
      backgroundColor: colors.palette.green22,
    },
    ProgressButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      lineHeight: 16,
      fontFamily: fonts.medium,
    },
  })
