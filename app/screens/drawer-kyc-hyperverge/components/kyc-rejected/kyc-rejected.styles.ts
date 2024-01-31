import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    KycFailed: {
      flexGrow: 1,
      alignItems: 'center',
      paddingHorizontal: 16,
      backgroundColor: colors.palette.white,
      paddingTop: Device.statusBarHeight,
      paddingBottom: 24,
    } as ViewStyle,

    KycFailedHeaderTitle: {
      marginVertical: 40,
      color: colors.palette.black212,
      fontSize: 20,
      lineHeight: 24,
      fontFamily: fonts.semibold,
    } as TextStyle,

    KycFailedBox: {
      backgroundColor: colors.palette.red4F4,
      paddingVertical: 17,
      paddingHorizontal: 16,
      marginBottom: 8,
      borderRadius: 8,
      alignSelf: 'stretch',
    } as ViewStyle,

    KycFailedTitle: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 24,
      fontFamily: fonts.medium,
      marginBottom: 8,
    } as TextStyle,

    KycFailedSubtitle: {
      color: colors.palette.grey646,
      fontSize: 14,
      lineHeight: 21,
    } as TextStyle,

    ImageStyle: {
      width: 60,
      height: 60,
      marginTop: Device.screenHeight * 0.01,
    } as ViewStyle,

    ProceedButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      alignSelf: 'stretch',
      marginTop: 40,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,

    ContactButton: {
      backgroundColor: colors.palette.transparent,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      alignSelf: 'stretch',
      marginTop: 4,
    } as ViewStyle,

    ContactButtonText: {
      color: colors.palette.greyA6A,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,
  })
