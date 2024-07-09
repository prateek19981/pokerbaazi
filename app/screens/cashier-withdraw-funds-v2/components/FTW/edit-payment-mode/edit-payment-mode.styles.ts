import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors, isDark) =>
  StyleSheet.create({
    Container: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
    },
    Heading: {
      fontSize: 16,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black,
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 17,
    },

    UpiText: {
      color: isDark ? colors.palette.greyDB : colors.palette.black212,
      fontWeight: '400',
      fontSize: 14,
    },
    UpiContainer: {
      paddingHorizontal: 6,
    } as ViewStyle,

    ActionView: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 30,
    } as ViewStyle,
    BackButton: {
      flex: 1,
      height: 44,
      marginRight: 16,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.transparent : colors.palette.white,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.white : colors.palette.green0F,
    } as ViewStyle,
    BackButtonText: {
      color: isDark ? colors.palette.white : colors.palette.green0F,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,
    WithdrawButton: {
      flex: 1,
      height: 44,
      borderRadius: 8,
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,
    WithdrawButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,
    PlaceholderStyle: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 14,
      marginHorizontal: 10,
      color: isDark ? colors.palette.white : colors.palette.grey54F,
    },
    BetterInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.greyDB : colors.palette.grey54F,
      borderRadius: 8,
      paddingHorizontal: 10,
      marginBottom: 20,
    },

    UPISuggestionView: {
      backgroundColor: colors.palette.blueF7 + '1A',
      alignSelf: 'baseline',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderWidth: 1,
      borderColor: colors.palette.grey03,
      marginHorizontal: 10,
      marginBottom: 10,
    } as ViewStyle,

    ErrorTextStyle: {
      fontSize: 10,
      marginTop: 16,
      height: 20,
      color: colors.palette.redD5,
    } as TextStyle,
    ButtonDisabledContainer: {
      backgroundColor: colors.palette.grey909,
    } as ViewStyle,
    FetchingUpi: {
      fontSize: 10,
      color: isDark ? colors.palette.white : colors.palette.black212,
      paddingHorizontal: 10,
    } as TextStyle,
    FetchingUpiContainer: {
      minHeight: 12
    } as ViewStyle,
  })
