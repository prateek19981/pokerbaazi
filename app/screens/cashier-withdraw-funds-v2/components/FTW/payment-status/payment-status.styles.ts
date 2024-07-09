import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark) =>
  StyleSheet.create({
    PaymentStatus: {
      alignItems: 'center',
    } as ViewStyle,

    IconStyle: {
      height: 64,
      width: 64,
      marginTop: 10,
      marginBottom: 14,
    } as ImageStyle,

    LottieContainer: {
      height: 64,
      width: 64,
      marginTop: 10,
      marginBottom: 14,
    },
    LottieView: {
      height: 140,
      width: 140,
      position: 'absolute',
      alignSelf: 'center',
      top: -12,
    },

    TitleStyle: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 20,
      fontFamily: fonts.medium,
      textAlign: 'center',
    } as TextStyle,

    TitleMarginStyle: {
      marginTop: 16,
    } as TextStyle,

    SubTitleStyle: {
      color: isDark ? colors.palette.white : colors.palette.black80,
      fontSize: 16,
      lineHeight: 20,
      textAlign: 'center',
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 32,
    } as TextStyle,

    ActionView: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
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
  })
