import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors, isDark) =>
  StyleSheet.create({
    ModeContainer: {
      paddingHorizontal: 15,
      paddingVertical: 0,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      borderRadius: 10,
    } as ViewStyle,
    UpiMainRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    CheckedIcon: {
      fontSize: 24,
      color: colors.palette.lightblue,
      marginRight: 16,
    } as ViewStyle,
    NewModeCenterContainer: {
      flex: 1,
    } as ViewStyle,
    RowDirection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    CancelContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 5,
      paddingHorizontal: 6,
      backgroundColor: isDark ? colors.palette.black212 : colors.palette.greyF2,
      borderRadius: 4,
    } as ViewStyle,
    CancelText: {
      color: isDark ? colors.palette.white : colors.palette.grey909,
    } as TextStyle,
    NewModeTitle: {
      fontFamily: fonts.medium,
      lineHeight: 16,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    NewModeSubtitle: {
      fontFamily: fonts.medium,
      color: colors.palette.gre7A7,
      fontSize: 12,
      marginTop: 4,
    } as TextStyle,
    IntroducingText: {
      fontSize: 9,
      color: colors.palette.white,
      fontFamily: fonts.medium,
    } as TextStyle,
    IntroducingContainer: {
      paddingHorizontal: 5,
      padding: 2,
      borderRadius: 4,
      marginHorizontal: 5,
    } as ViewStyle,
  })
