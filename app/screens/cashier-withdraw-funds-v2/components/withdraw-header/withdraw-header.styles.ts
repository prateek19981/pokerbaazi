import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium,
    } as TextStyle,
    WithdrawLimitContainer: {
      paddingTop: 7,
      marginTop: 3,
    },
    WithdrawLimitValidationContainer: {
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.red2b : colors.palette.white,
      borderColor: isDark ? colors.palette.brown64 : colors.palette.orange249,
      borderWidth: 1,
      marginHorizontal: 10,
      marginBottom: 5,
      flexDirection: 'row',
      alignItems: 'center',
    },
    WithdrawLimitExhaustedBorder: {
      borderWidth: 1,
      borderColor: colors.palette.redEC,
    },

    WithdrawLimitExhaustedBorderBottom: {
      borderBottomColor: colors.palette.redEC,
    },
    WithdrawLimitValidationText: {
      fontSize: 12,
      color: isDark ? colors.palette.white : colors.palette.black212,
      marginRight: 8,
      flex: 1,
    },
    CenteredRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    WithdrawLimitActionText: {
      color: colors.palette.blueF7,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginRight: 4,
    },
    RightIcon: {
      transform: [{ rotate: '90deg' }],
    },
    WithdrawLimitTrinagleContainer: {
      position: 'absolute',
      left: 40,
      top: -7,
      width: 14,
      height: 7,
    },

    WithdrawLimitTriangle: {
      width: 14,
      height: 7,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 7,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC,
    },

    WithdrawLimitTriangleInside: {
      width: 14,
      height: 7,
      zIndex: 1,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 7,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      marginTop: -5,
      borderBottomColor: isDark ? colors.palette.red2b : colors.palette.white,
    },
    MarginTop: {
      marginTop: 10,
    },
    IntroducingContainer: {
      padding: 6,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,
    IntroducingText: {
      color: colors.palette.white,
      fontFamily: fonts.regular,
      fontSize: 12,
      paddingHorizontal: 8,
    } as TextStyle,
    IntroducingSubText: {
      fontFamily: fonts.semibold,
    } as TextStyle,
    CommonPadding: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    } as ViewStyle,
    WithdrawableBalanceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
    } as ViewStyle,
    WithdrawableBalance: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      fontSize: 18,
      fontFamily: fonts.medium,
    },
    WithdrawalAvailableBalanceText3: {
      color: isDark ? colors.palette.grey909 : colors.palette.black80,
      fontFamily: fonts.regular,
      marginRight: 4,
    } as TextStyle,
    WithdrawalAvailableBalance: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    InfoIcon: {
      width: 16,
      height: 16,
      color: colors.palette.greyA6A,
    } as ViewStyle,
    WithdrawalInputBoxContainer: {
      marginVertical: 14,
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
      borderWidth: 2,
      borderColor: isDark ? colors.palette.transparent : colors.palette.blue733,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderRadius: 16,
      paddingBottom: 4,
    } as ViewStyle,
    WithdrawInputContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      paddingHorizontal: 5,
      paddingVertical: 10,
      paddingTop: 5,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueEFF6
    } as ViewStyle,
    WithdrawInputSubContainer: {
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: 0,
      marginHorizontal: 8,
      marginTop: 8,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueDAE
    } as ViewStyle,
    WithdrawInputSubContainerNoTDS: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white
    } as ViewStyle,
    placeHolderStyle: {
      fontSize: 20,
      fontFamily: fonts.regular,
      marginTop: Device.OS === 'android' ? 10 : 14,
      paddingHorizontal: 14,
      color: colors.palette.grey909,
    } as TextStyle,
    TDSNoteContainer: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10
    },
    TDSNoteTextContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,
    TDSNoteText: {
      fontSize: 12,
      fontFamily: fonts.regular,
      marginRight: 4,
      color: colors.palette.black212
    },
    TDSBalance: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.black00
    },
    WithdrawInput: {
      marginTop: 1,
      marginHorizontal: 1,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      borderWidth: 1,
      borderColor: colors.palette.blue733,
      padding: 14,
      borderRadius: 8,
      marginBottom: 0,
    } as ViewStyle,
    InputStyle: {
      fontSize: 20,
      fontFamily: fonts.semibold,
    } as TextStyle,

    WithdrawLimitLowCountBorder: {
      borderWidth: 1,
      borderColor: colors.palette.orange249,
    },
    WithdrawErrorText: {
      color: colors.palette.redD5,
      fontSize: 12,
      paddingHorizontal: 10,
    },
    WithdrawNoteText: {
      color: colors.palette.redF27,
      fontSize: 12,
      paddingHorizontal: 10,
    },
    ProceedButton: {
      padding: 14,
      margin: 14,
      borderRadius: 8,
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,

    DisabledProceedButton: {
      padding: 14,
      margin: 14,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,

    DisabledProceedButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle
  })
