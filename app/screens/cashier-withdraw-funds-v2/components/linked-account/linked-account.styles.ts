import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    PaymentModeContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.grey8F9,
      paddingVertical: 8,
    } as ViewStyle,
    CommonPadding: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    } as ViewStyle,
    SectionUnderlined: {
      borderBottomWidth: 1,
      borderBottomColor: isDark ? colors.palette.white15 : colors.palette.black10,
      paddingVertical: 8,
    } as ViewStyle,
    SectionHeading: {
      color: isDark ? colors.palette.greyD3D : colors.palette.black80,
      fontSize: 12,
    } as TextStyle,
    DisableState: {
      opacity: 0.4,
    },
    CenteredRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    SectionContainer: {
      paddingVertical: 8,
    } as ViewStyle,
    UpiIconContainer: {
      borderWidth: 1,
      paddingVertical: 16,
      paddingHorizontal: 4,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.black80 : colors.palette.greyA6A,
    },
    BankIconContainer: {
      borderWidth: 1,
      borderRadius: 8,
      width: 48,
      height: 48,
      borderColor: isDark ? colors.palette.black80 : colors.palette.black15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ModeTitle: {
      flex: 1,
      color: isDark ? colors.palette.white : colors.palette.black,
      lineHeight: 22,
      marginHorizontal: 10,
    },
    FlexDirectionRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    AccountNo: {
      marginRight: 4,
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center',
    },
    LottieContainer: {
      height: 20,
      width: 20,
    } as ViewStyle,
    ChangeText: {
      fontSize: 12,
      color: colors.palette.blue100,
      fontFamily: fonts.medium,
    } as TextStyle,
    InvalidBankAccountContainer: {
      paddingVertical: 4,
      backgroundColor: colors.palette.red213,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    InvalidBankAccountText: {
      color: colors.palette.redD5,
      marginLeft: 8,
      fontSize: 12,
    },
    LinkUpiTileContianer: {
      paddingVertical: 18,
    },
  })
