import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    KycLoadingContainer: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      paddingBottom: 40,
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    KycBgStyle: {
      position: 'absolute',
      width: 132,
      height: 360,
    } as ViewStyle,

    KycLoadingLeftBg: {
      left: 0,
    } as ViewStyle,

    KycLoadingRightBg: {
      right: 0,
    } as ViewStyle,

    KycLoadingBody: {
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,

    IconContainerStyle: {
      height: 144,
      width: 144,
      backgroundColor: colors.palette.blueF4,
      borderRadius: 144,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 33,
      marginTop: 53,
    } as ViewStyle,

    BodyIcon: {
      height: 80,
      width: 80,
    } as ImageStyle,

    LottieTitle: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 20,
      textAlign: 'center',
    } as TextStyle,
  })
