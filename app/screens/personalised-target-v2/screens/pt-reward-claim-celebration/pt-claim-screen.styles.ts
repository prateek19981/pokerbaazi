import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    MainContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.blue04
    } as ViewStyle,

    ButtonContainer: {
      flex: 1,
      borderRadius: 8,
      marginHorizontal: 24,
      alignItems: 'center',
      backgroundColor: colors.palette.grey010,
      borderColor: colors.palette.white20,
      borderWidth: 1
    } as ViewStyle,

    ButtonTitle: {
      fontSize: 14,
      fontFamily: fonts.semibold,
      paddingVertical: 13,
      color: colors.palette.white
    } as TextStyle,

    ButtonWrapper: {
      flexDirection: 'row',
      position: 'absolute',
      bottom: 39.33,
      zIndex: 10
    } as ViewStyle,

    ImageContainer: {} as ViewStyle,

    Icon: {
      width: 65,
      height: 65,
      alignSelf: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 1,
      overflow: 'visible',
      top: -34
    } as ImageStyle,

    HeaderTextContainer: {
      alignItems: 'center',
      marginBottom: 70
    } as ViewStyle,

    CreditedTextContainer: {
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginTop: 33
    } as ViewStyle,

    HeadingText: {
      fontSize: 32,
      fontFamily: fonts.bold,
      color: colors.palette.yellowFEA
    } as TextStyle,

    SubHeadingText: {
      fontSize: 14,
      color: colors.palette.yellowD9C,
      marginTop: 5
    } as TextStyle,

    CreditedContainer: {
      borderWidth: 1.5,
      borderColor: colors.palette.blueD1,
      borderStyle: 'solid',
      borderRadius: 12,
      marginHorizontal: 8
    } as ViewStyle,

    CreditedText: {
      fontSize: 12,
      lineHeight: 16,
      color: colors.palette.white
    } as TextStyle,

    CreditedValueText: {
      fontSize: 16,
      fontFamily: fonts.bold,
      marginTop: 4,
      marginBottom: 12,
      paddingHorizontal: 16,
      textAlign: 'center',
      color: colors.palette.yellowFEA
    } as TextStyle,

    RewardContainer: {
      flexDirection: 'row',
      marginHorizontal: 20
    } as ViewStyle,

    CustomLottieView: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 2
    },

    BgBlue: {
      backgroundColor: colors.palette.blue04
    },

    WhiteText: {
      color: colors.palette.white
    },
    RewardSubContainer: {
      flex: 1,
      maxWidth: (Device.screenWidth - 48) / 2

    },
    Ticket: {
      width: 52,
      height: 52,
      alignSelf: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 1,
      overflow: 'visible',
      top: -28
    },
    Cash: {
      width: 44,
      height: 50,
      alignSelf: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 1,
      overflow: 'visible',
      top: -25
    },
    Background: { width: '100%', height: '100%', position: 'absolute', bottom: -150 }
  })
