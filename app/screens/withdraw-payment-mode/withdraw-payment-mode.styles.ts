import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors, isDark) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
    },
    ContentContainer: {
      flex: 1,
    },
    Heading: {
      fontSize: 16,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black,
      padding: 15,
      paddingTop: 26,
    },
    UpiTextIconRow: {
      flex: 1,
      flexDirection: 'row',
    } as ViewStyle,

    UpiText: {
      color: isDark ? colors.palette.greyDB : colors.palette.black212,
      fontWeight: '400',
      fontSize: 14,
    },
    UpiContainer: {
      paddingHorizontal: 10,
    } as ViewStyle,
    ParentContainer: {
      paddingVertical: 18,
    } as ViewStyle,
    EditBankContainer: {
      flex: 1,
    } as ViewStyle,
    WithdrawButton: {
      padding: 14,
      margin: 14,
      marginBottom: Device.insetBottom || 10,
      borderRadius: 8,
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,
    WithdrawButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,
    PlaceholderStyle: {
      backgroundColor: colors.screenBackgroundColorHigh,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 14,
      marginHorizontal: 10,
    },
    ErrorPlaceholderStyle: {
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 12,
      marginHorizontal: 10,
      color: colors.palette.redD5,
    },
    BetterInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.greyDB : colors.palette.grey54F,
      borderRadius: 8,
      paddingHorizontal: 10,
      marginVertical: 20,
    },
    ErrorInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: colors.palette.redD5,
      borderRadius: 8,
      paddingHorizontal: 10,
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
    Divider: {
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.black10,
      height: 1,
    },
    FetchingUpi: {
      fontSize: 10,
      color: isDark ? colors.palette.white : colors.palette.black212,
      paddingHorizontal: 10,
    } as TextStyle,
    LinkUpiContainer: {
      backgroundColor: colors.backgroundColor,
      paddingVertical: 0,
    },

    InvalidBankAccountContainer: {
      paddingVertical: 4,
      backgroundColor: colors.palette.red213,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    InvalidBankAccountText: {
      color: colors.palette.redD5,
      marginLeft: 8,
      fontSize: 12,
      flex: 1,
    },
  })
