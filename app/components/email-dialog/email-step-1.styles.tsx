import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Row: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    DetailsContainer: {
      paddingHorizontal: 16,
    } as ViewStyle,

    HiddenInput: {
      height: 0.01,
      opacity: 0.01,
    } as ViewStyle,

    Heading: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.semibold,
      marginBottom: 8,
    } as TextStyle,

    SubHeading: {
      color: colors.palette.grey646,
      fontSize: 12,
    } as TextStyle,

    PlaceholderStyle: {
      backgroundColor: colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 14,
      marginHorizontal: 10,
      color: colors.palette.grey54F,
    } as TextStyle,

    ErrorPlaceholderStyle: {
      backgroundColor: colors.screenBackgroundColorHigh,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 12,
      marginHorizontal: 10,
      color: colors.palette.red61E,
    } as TextStyle,

    ErrorTextStyle: {
      fontSize: 10,
      marginTop: 16,
      height: 20,
      color: colors.palette.redD5,
    } as TextStyle,

    InputStyle: {
      color: colors.palette.black1D1,
    } as TextStyle,

    BetterInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: colors.palette.grey54F,
      borderRadius: 8,
      paddingHorizontal: 10,
      marginVertical: 24,
      marginHorizontal: 0,
    },
    ErrorInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: colors.palette.redD5,
      borderRadius: 8,
      paddingHorizontal: 10,
      marginVertical: 34,
      marginHorizontal: 0,
    },

    ActionButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      marginTop: 4,
    } as ViewStyle,

    ActionButtonText: {
      color: colors.palette.white,
      fontSize: 16,
    } as TextStyle,

    ButtonDisabledContainer: {
      backgroundColor: colors.palette.grey909,
    } as ViewStyle,

    MarginOrRow: {
      marginTop: 18,
      marginBottom: 8,
    } as ViewStyle,

    OrLine: {
      flex: 1,
      borderColor: colors.palette.black10,
      borderBottomWidth: 1,
    } as ViewStyle,

    OrText: {
      marginHorizontal: 6,
      fontSize: 14,
      lineHeight: 24,
      color: colors.palette.gre7A7,
    } as TextStyle,

    GoogleIcon: {
      height: 24,
      width: 24,
      marginRight: 8,
    } as ImageStyle,

    ContinueButton: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      borderWidth: 1,
      borderColor: colors.palette.black10,
    } as ViewStyle,

    ContinueButtonText: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 24,
    } as TextStyle,
  })
