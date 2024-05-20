import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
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

    LottieView: {
      height: 280,
      width: 280,
    } as ViewStyle,

    LottieFetchingView: {
      height: 80,
      width: 80,
    } as ViewStyle,

    LottieFetchedView: {
      height: 120,
      width: 120,
      // marginBottom: 17,
    } as ViewStyle,

    FetchedContainerStyle: {
      marginBottom: 17,
      marginTop: 47,
    } as ViewStyle,

    LottieSelfieView: {
      height: 280,
      width: 280,
    } as ViewStyle,

    SelfieContainerStyle: {
      marginTop: 55,
      marginBottom: 19,
    } as ViewStyle,

    FetchingContainerStyle: {
      height: 144,
      width: 144,
      borderRadius: 144,
      backgroundColor: colors.palette.blueF4,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 33,
      marginTop: 43,
    } as ViewStyle,

    TitleContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    DotStyle: {
      backgroundColor: colors.palette.black212,
      padding: 2,
      borderRadius: 10,
      marginHorizontal: 1,
      marginBottom: 4,
      color: colors.palette.black212,
      fontSize: 16,
    },

    LottieTitle: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 20,
      textAlign: 'center',
    } as TextStyle,

    LottieSubTitle: {
      color: colors.palette.black212,
      fontSize: 14,
      textAlign: 'center',
      marginTop: 8,
    } as TextStyle,
  })
