import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    KycPending: {
      flexGrow: 1,
      alignItems: 'center',
      paddingHorizontal: 16,
      backgroundColor: colors.palette.white,
      paddingTop: Device.statusBarHeight,
      paddingBottom: 24,
    } as ViewStyle,

    KycPendingHeaderTitle: {
      marginTop: 40,
      marginBottom: 16,
      color: colors.palette.black212,
      fontSize: 20,
      lineHeight: 24,
      fontFamily: fonts.medium,
      textAlign: 'center',
    } as TextStyle,

    KycPendingHeaderSubTitle: {
      color: colors.palette.black80,
      fontSize: 16,
      lineHeight: 20,
      textAlign: 'center',
    } as TextStyle,

    KycPendingBoxContainer: {
      alignSelf: 'stretch',
      backgroundColor: colors.palette.orange005,
      borderColor: colors.palette.orange010,
      borderWidth: 1,
      borderRadius: 8,
      marginVertical: 40,
    } as ViewStyle,

    KycPendingBox: {
      paddingVertical: 15,
      paddingRight: 12,
      paddingLeft: 12,
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    KycPendingBoxBorder: {
      borderBottomColor: colors.palette.orange010,
      borderBottomWidth: 1,
    } as ViewStyle,

    KycPendingTitle: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 24,
      fontFamily: fonts.medium,
      marginBottom: 8,
      flex: 1,
    } as TextStyle,

    KycPendingStatus: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.orange242,
      borderRadius: 32,
      paddingHorizontal: 10,
      height: 20,
    } as ViewStyle,

    KycPendingSubtitle: {
      color: colors.palette.redF27,
      fontSize: 12,
      fontFamily: fonts.medium,
    } as TextStyle,

    ImageStyle: {
      width: 60,
      height: 60,
      marginTop: Device.screenHeight * 0.02,
    } as ViewStyle,

    ArrowIcon: {
      height: 24,
      width: 24,
      marginLeft: 4,
      transform: [{ rotate: '-90deg' }],
      tintColor: colors.palette.white,
    } as ImageStyle,

    ProceedButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
      alignSelf: 'stretch',
      flexDirection: 'row',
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
      marginTop: 5,
    } as ViewStyle,

    ContactButtonText: {
      color: colors.palette.greyA6A,
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,
  })
