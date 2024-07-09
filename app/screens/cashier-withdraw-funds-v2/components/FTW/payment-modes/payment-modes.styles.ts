import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Title: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 16,
      paddingTop: 9,
      paddingBottom: 8,
      paddingHorizontal: 16,
    } as TextStyle,

    Divider: {
      marginVertical: 3,
      padding: 0.4,
      backgroundColor: isDark ? colors.palette.white15 : colors.palette.black10,
    } as ViewStyle,

    LinkUpiContainer: {
      paddingHorizontal: 16,
      backgroundColor: colors.palette.transparent,
    },

    UpiIconContainerStyle: {
      height: 42,
      width: 42,
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: isDark ? colors.palette.black80 : colors.palette.black10,
    },

    ModeTitle: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      lineHeight: 22,
      fontFamily: fonts.medium,
    } as TextStyle,
    ModeSubtitle: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 12,
      textAlign: 'center',
    } as TextStyle,
    RowDirection: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    WithdrawTypeStyle: {
      marginTop: -20,
      marginBottom: -20,
      maxHeight: Device.screenHeight * 0.75,
    } as ViewStyle,
  })
