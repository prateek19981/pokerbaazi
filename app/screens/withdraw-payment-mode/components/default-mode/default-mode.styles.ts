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
    DisabledModeContainer: {
      paddingHorizontal: 15,
      paddingVertical: 0,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      borderRadius: 10,
      opacity: 0.4,
    } as ViewStyle,
    UpiMainRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    UncheckedIcon: {
      fontSize: 24,
      color: colors.palette.grey999,
      marginRight: 16,
    } as ViewStyle,
    CheckedIcon: {
      fontSize: 24,
      color: colors.palette.lightblue,
      marginRight: 16,
    } as ViewStyle,
    TitlesContainer: {
      flex: 1,
    } as ViewStyle,
    ModeTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    ModeTitle: {
      lineHeight: 18,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    ModeSubtitle: {
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    DefaultTag: {
      marginLeft: 8,
      paddingHorizontal: 5,
      padding: 4,
      backgroundColor: colors.palette.blueF7,
      borderRadius: 4,
      transform: [{ translateY: -2 }],
    } as ViewStyle,
    DefaultTagText: {
      fontSize: 9,
      fontFamily: fonts.medium,
      color: colors.palette.white,
    } as TextStyle,
    RowDirection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    EditContainer: {
      padding: 10,
      backgroundColor: isDark ? colors.palette.black212 : colors.palette.greyF2,
      borderRadius: 8,
    } as ViewStyle,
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
  })
