import { fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any): StyleSheet.NamedStyles<ObjectType> =>
  StyleSheet.create({
    Row: {
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,

    EditFilledIcon: {
      height: 16,
      width: 16
    } as ImageStyle,

    EditText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 16,
      color: colors.palette.lightblue
    } as TextStyle,

    AlertInfoContainer: {
      alignItems: 'flex-start',
      paddingHorizontal: 16
    } as ViewStyle,

    LockIcon: {
      width: 40,
      height: 40
    },

    HeadingContainer: {
      marginLeft: 16,
      flex: 1
    },

    OTPText: {
      fontFamily: fonts.semibold,
      fontSize: 18,
      lineHeight: 24,
      color: colors.palette.black212,
      marginBottom: 4
    } as TextStyle,
    EmailMobileText: {
      fontFamily: fonts.regular,
      fontSize: 14,
      color: colors.palette.gre7A7,
      lineHeight: 16,
      flex: 1
    } as TextStyle,
    Flex1: {
      flex: 1
    },
    OTPTextContainer: {
      marginTop: 28,
      flexDirection: 'row',
      justifyContent: 'flex-start'
    } as ViewStyle,

    OtpContainerStyle: {
      justifyContent: 'space-between'
    } as ViewStyle,

    OtpViewStyle: {
      height: 43,
      width: 43,
      borderRadius: 8,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.greyBF
    } as ViewStyle,

    OutputTextStyle: {
      color: colors.palette.black
    } as TextStyle,

    ErrorText: {
      color: colors.palette.redAE,
      fontSize: 14,
      fontFamily: fonts.regular,
      marginTop: 8
    } as TextStyle,

    TimerContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      width: 42
    } as ViewStyle,

    NoOtpText: {
      fontSize: 14,
      lineHeight: 16,
      fontFamily: fonts.regular,
      color: colors.palette.gre7A7,
      textAlign: 'center'
    } as TextStyle,

    ResendOtpText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 16,
      color: colors.palette.black212,
      textDecorationLine: 'underline'
    } as TextStyle,

    ResendGreyText: {
      color: colors.palette.greyFC,
      fontFamily: fonts.regular
    } as TextStyle,

    ContainerButton: {
      height: 48,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      backgroundColor: colors.palette.blue04,
      marginTop: 28
    } as ViewStyle,

    ButtonText: {
      fontFamily: fonts.regular,
      color: colors.palette.white,
      fontSize: 16
    } as TextStyle,

    ButtonDisabledContainer: {
      backgroundColor: colors.palette.grey909
    } as ViewStyle
  })
