import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SelfieDetails: {
      flexGrow: 1,
      alignItems: 'flex-start',
      paddingHorizontal: 16,
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    SelfieDetailsTitle: {
      marginTop: 38,
      marginBottom: 8,
      color: colors.palette.black212,
      fontSize: 20,
      fontFamily: fonts.semibold,
    } as TextStyle,

    SelfieDetailsSubtitle: {
      color: colors.palette.grey646,
      fontSize: 14,
      lineHeight: 21,
    } as TextStyle,

    CarouselBox: {
      alignItems: 'center',
      marginTop: Device.screenHeight * 0.09,
      marginBottom: 20,
      width: '100%',
      position: 'relative',
    } as ViewStyle,

    SlideViewContainer: {
      alignItems: 'center',
      flex: 1,
    } as ViewStyle,

    ImageStyle: {
      width: 280,
      height: 120,
      marginBottom: 64,
    } as ViewStyle,

    SlideTitle: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 20,
      textAlign: 'center',
      marginHorizontal: 8,
    } as TextStyle,

    SlideDesc: {
      color: colors.palette.black212,
      fontSize: 14,
      textAlign: 'center',
      marginVertical: 8,
      marginHorizontal: Device.screenWidth * 0.12,
    } as TextStyle,

    PaginationContainer: {
      height: 5,
      width: 5,
      flexDirection: 'row',
      position: 'absolute',
      top: 160,
    } as ViewStyle,

    PaginationActiveDot: {
      backgroundColor: colors.palette.blue04,
      height: 5,
      width: 5,
      borderRadius: 5,
      marginHorizontal: 2,
    },
    PaginationInActiveDot: {
      backgroundColor: colors.palette.greyD3D,
      height: 5,
      width: 5,
      borderRadius: 5,
      marginHorizontal: 2,
    },

    BottomAction: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingVertical: 24,
      width: '100%',
    } as ViewStyle,

    ProceedButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      textTransform: 'capitalize',
    } as TextStyle,
  })
