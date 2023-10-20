import { fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
// import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    // container styles
    SwipeContainerStyle: {} as ViewStyle,
    AnimatedContainerStyle: {} as ViewStyle,

    LayoutContainer: { width: '100%', paddingHorizontal: 15 } as ViewStyle,
    Container: {
      alignItems: 'center',
      width: '100%',
      backgroundColor: isDark ? colors.palette.grey11 : colors.palette.redFFF,
      borderColor: colors.palette.grey2F3,
      borderWidth: isDark ? 1 : 0,
      borderRadius: 16,
      paddingHorizontal: 24,
    } as ViewStyle,
    LottieContainer: {
      marginTop: 8,
      marginBottom: 3
    } as ViewStyle,
    TitleContainer: {
      width: '100%', marginBottom: 13
    } as ViewStyle,
    SubTitleContainer: {
      width: '100%'
    } as ViewStyle,
    ButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: 32,
      marginTop: 24,
    } as ViewStyle,
    CancelContainer: {
      backgroundColor: colors.transparent,
      width: 127,
      height: 39,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? colors.palette.grey317 : colors.palette.greyFC,
      borderRadius: 8,
    } as ViewStyle,
    ProceedContainer: {
      backgroundColor: isDark ? colors.palette.grey317 : colors.palette.blue04,
      width: 127,
      height: 39,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
    } as ViewStyle,

    // lottie style
    LottieStyle: {
      height: 91,
      width: 91,
    } as ImageStyle,

    // text style
    TitleTextStyle: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      textAlign: "center",
      fontFamily: fonts.medium,
      fontSize: 18,
      lineHeight: 24,
    } as TextStyle,
    SubTitleTextStyle: {
      color: isDark ? colors.palette.grayBD : colors.palette.black212,
      textAlign: "center",
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 20,
    } as TextStyle,
    CancelTextStyle: {
      color: isDark ? colors.palette.greyD3D : colors.palette.greyFC,
      textAlign: "center",
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 24,
    } as TextStyle,
    ProceedTextStyle: {
      color: colors.palette.white,
      textAlign: "center",
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 24,
    } as TextStyle,
  })
