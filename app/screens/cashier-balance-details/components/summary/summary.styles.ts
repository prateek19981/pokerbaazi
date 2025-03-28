import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
      paddingVertical: 20,
      width: 300
    } as ViewStyle,

    SeparatorStyle: {
      height: 1,
      width: '100%',
      backgroundColor: isDark ? colors.palette.whiteO1 : colors.palette.black10,
      marginVertical: 10
    },

    FieldRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    } as ViewStyle,

    TitleText: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.white : colors.palette.black212
    } as TextStyle,

    DescriptionText: {
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.regular,
      color: colors.palette.greyB3
    } as TextStyle,

    AmountText: {
      fontSize: 14,
      lineHeight: 25,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212
    } as TextStyle,

    SubHeadingText: {
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      textAlign: 'center',
      marginBottom: 12
    } as TextStyle,

    SubHeadingSecondText: {
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      textAlign: 'center',
      marginBottom: 24
    } as TextStyle
  })
