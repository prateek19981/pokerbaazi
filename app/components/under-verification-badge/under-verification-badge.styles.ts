import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    UnderVerificationBox: {
      backgroundColor: isDark ? colors.palette.lightOrange15 : colors.palette.gold0EB,
      paddingHorizontal: 10,
      paddingVertical: 8,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
    } as ViewStyle,
    UnderVerificationText: {
      fontSize: 12,
      color: isDark ? colors.palette.orange15 : colors.palette.redF27,
      fontFamily: fonts.medium,
      textAlign: 'center',
    } as TextStyle,
  })
