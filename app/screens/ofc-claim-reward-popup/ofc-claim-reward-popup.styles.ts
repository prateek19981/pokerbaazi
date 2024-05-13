import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    MainContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    ButtonContainer: {
      flex: 1,
      borderRadius: 8,
      marginHorizontal: 24,
      alignItems: 'center',
    } as ViewStyle,
    ButtonTitle: {
      fontSize: 14,
      fontFamily: fonts.semibold,
      paddingVertical: 13,
    } as TextStyle,
    ButtonWrapper: {
      flexDirection: 'row',
      position: 'absolute',
      bottom: 39.33,
    } as ViewStyle,

    ImageContainer: {} as ViewStyle,
    Icon: {
      width: 112,
      height: 112,
      alignSelf: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 1,
      top: -54,
    } as ImageStyle,
    HeaderTextContainer: {
      alignItems: 'center',
      marginBottom: 83,
    } as ViewStyle,
    CreditedTextContainer: {
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginBottom: 15,
      marginTop: 69
    } as ViewStyle,
    HeadingText: {
      fontSize: 36,
      fontFamily: fonts.bold,
    } as TextStyle,
    SubHeadingText: {
      fontSize: 14,
      color: colors.palette.gre7A7,
      marginTop: 6,
    } as TextStyle,
    CreditedContainer: {
      backgroundColor: colors.palette.whiteE8,
      borderWidth: 1.5,
      borderColor: colors.palette.orangeD5,
      borderStyle: 'solid',
      borderRadius: 12,
      paddingHorizontal: 12,
      marginHorizontal: 16,
    } as ViewStyle,
    CreditedText: {
      fontSize: 18,
      color: colors.palette.orangeBB,
    } as TextStyle,
    CreditedValueText: {
      fontSize: 27.35,
      color: colors.palette.orangeCA,
      fontFamily: fonts.bold,
      marginVertical: 6,
      includeFontPadding: false,
      textAlign: 'center'
    } as TextStyle,
    row: {
      flexDirection: 'row',
    } as ViewStyle,
    CustomLottieView: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 2,
    },
    BgBlue: {
      backgroundColor: colors.palette.blue04,
    },
    WhiteText: {
      color: colors.palette.white,
    }
  })
