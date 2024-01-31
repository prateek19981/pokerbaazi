import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    KycInstructionsContainer: {
      flexGrow: 1,
    } as ViewStyle,

    KycInstructions: {
      flexGrow: 1,
      paddingHorizontal: 16,
    } as ViewStyle,

    KycInstructionsTitle: {
      marginTop: 20,
      color: colors.palette.white,
      fontSize: 22,
      lineHeight: 24,
      fontFamily: fonts.medium,
      textTransform: 'capitalize',
      textAlign: 'center',
    } as TextStyle,

    KycInstructionsSubTitle: {
      marginTop: 12,
      color: colors.palette.white,
      fontSize: 18,
      // fontFamily: fonts.bold,
      textAlign: 'center',
    } as TextStyle,

    CarouselBox: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 20,
    } as ViewStyle,

    LottieViewContainer: {
      alignItems: 'center',
      paddingHorizontal: 24,
    } as ViewStyle,

    LottieView: {
      height: 180,
      width: 180,
    } as ViewStyle,

    LottieTitle: {
      color: colors.palette.white,
      fontSize: 20,
      fontFamily: fonts.medium,
      lineHeight: 24,
      textAlign: 'center',
      marginTop: 12,
    } as TextStyle,

    LottieDesc: {
      color: colors.palette.greyBDB,
      fontSize: 12,
      lineHeight: 16,
      textAlign: 'center',
      marginVertical: 8,
      // marginHorizontal: 8,
    } as TextStyle,

    PaginationActiveDot: {
      backgroundColor: colors.palette.white,
      height: 5,
      width: 5,
      borderRadius: 5,
      marginHorizontal: 2,
    },
    PaginationInActiveDot: {
      backgroundColor: colors.palette.grey909,
      height: 5,
      width: 5,
      borderRadius: 5,
      marginHorizontal: 2,
    },
    PaginationContainer: {
      height: 5,
      width: 5,
      flexDirection: 'row',
    } as ViewStyle,

    KycInstructionsBox: {
      marginVertical: 28,
      borderRadius: 8,
      backgroundColor: colors.palette.white1A,
      paddingHorizontal: 16,
      paddingVertical: 19,
    } as ViewStyle,

    KycInstructionsBoxTitle: {
      color: colors.palette.white,
      fontSize: 14,
      lineHeight: 24,
      textTransform: 'capitalize',
      fontFamily: fonts.medium,
      marginBottom: 6,
    } as TextStyle,

    KycInstructionsText: {
      color: colors.palette.greyBDB,
      fontSize: 12,
      marginLeft: 10,
      lineHeight: 16,
    } as TextStyle,

    BulletPoint: {
      fontSize: 4,
      marginTop: 6,
      marginLeft: 6,
      color: colors.palette.grey909,
    } as TextStyle,

    FlexDirectionRow: {
      flexDirection: 'row',
    } as ViewStyle,

    BottomAction: {
      // flex: 1,
      justifyContent: 'flex-end',
      paddingVertical: 28,
      width: '100%',
    } as ViewStyle,

    LetsBeginButton: {
      backgroundColor: colors.palette.white,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
    } as ViewStyle,

    LetsBeginButtonText: {
      color: colors.palette.black212,
      fontSize: 16,
      textTransform: 'capitalize',
      fontFamily: fonts.medium,
    } as TextStyle,

    ButtonHelpText: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 12,
      paddingHorizontal: 8,
    } as ViewStyle,

    FlashIcon: {
      height: 18,
      width: 16,
    } as ImageStyle,

    TakeLessThanText: {
      marginLeft: 8,
      color: colors.palette.white,
      fontSize: 12,
      // textAlign: 'center',
    } as TextStyle,
  })
