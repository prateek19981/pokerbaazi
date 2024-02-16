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
      flex: 1
    },
    Heading: {
      fontSize: 16,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black,
      padding: 15,
      paddingTop: 26
    },
    RowDirection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    UpiMainRow: {
      flexDirection: 'row',
      // justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    UpiTextIconRow: {
      flex: 1,
      flexDirection: 'row',
    } as ViewStyle,

    UpiText: {
      color: isDark ? colors.palette.greyDB : colors.palette.black212,
      fontWeight: '400',
      fontSize: 14,
    },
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
    UpiContainer: {
      paddingHorizontal: 10,
      // paddingVertical: 10,
      // backgroundColor: colors.palette.white,
      // borderRadius: 10,
    } as ViewStyle,
    ParentContainer: {
      paddingVertical: 18,
    } as ViewStyle,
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
      opacity: 0.4
    } as ViewStyle,
    ModeTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    ModeTitle: {
      // flex: 1,
      lineHeight: 18,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    ModeSubtitle: {
      fontFamily: fonts.medium,
      // lineHeight: 20,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    NewModeCenterContainer: {
      flex: 1
    } as ViewStyle,
    NewModeTitle: {
      // flex: 1,
      fontFamily: fonts.medium,
      lineHeight: 16,
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    NewModeSubtitle: {
      fontFamily: fonts.medium,
      color: colors.palette.gre7A7,
      fontSize: 12,
      marginTop: 4
    } as TextStyle,
    EditContainer: {
      padding: 10,
      backgroundColor: isDark ? colors.palette.black212 : colors.palette.greyF2,
      borderRadius: 8,
    } as ViewStyle,
    EditBankContainer: {
      flex: 1
    } as ViewStyle,
    WithdrawButton: {
      padding: 14,
      margin: 14,
      marginBottom: (Device.insetBottom || 10),
      borderRadius: 8,
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,
    WithdrawButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14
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
    ErrorTextStyle: {
      fontSize: 10,
      marginTop: 16,
      height: 20,
      color: colors.palette.redD5,
    } as TextStyle,
    ButtonDisabledContainer: {
      backgroundColor: colors.palette.grey909,
    } as ViewStyle,
    IntroducingText: {
      fontSize: 9,
      color: colors.palette.white,
      fontFamily: fonts.medium
    } as TextStyle,
    IntroducingContainer: {
      paddingHorizontal: 5,
      padding: 2,
      borderRadius: 4,
      marginHorizontal: 5
    } as ViewStyle,
    Divider: {
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.black10,
      height: 1
    },
    TitlesContainer: {
      flex: 1
    } as ViewStyle,
    FetchingUpi: {
      fontSize: 10,
      color: isDark ? colors.palette.white : colors.palette.black212,
      paddingHorizontal: 10
    } as TextStyle,
    LinkUpiContainer: {
      backgroundColor: colors.backgroundColor,
      paddingVertical: 0
    },

    InvalidBankAccountContainer: {
      paddingVertical: 4,
      backgroundColor: colors.palette.red213,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16
    },
    InvalidBankAccountText: {
      color: colors.palette.redD5,
      marginLeft: 8,
      fontSize: 12,
      flex: 1
    },
  })
