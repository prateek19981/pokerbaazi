import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Modal: {
      justifyContent: 'center',
    } as ViewStyle,

    Container: {
      backgroundColor: colors.inverseLoaderColor,
      height: '100%',
      justifyContent: 'space-between',
    } as ViewStyle,

    HowToPlayButtonLeft: {
      height: 37,
      alignSelf: 'center',
      backgroundColor: colors.palette.green22,
      borderColor: colors.palette.green22,
    } as ViewStyle,

    HowToPlayButtonRight: {
      height: 37,
      alignSelf: 'center',
      backgroundColor: colors.palette.green22,
      borderColor: colors.palette.green22,
    } as ViewStyle,

    ButtonTitle: {
      fontSize: 14,
      lineHeight: 16.8,
      color: colors.palette.white,
    } as TextStyle,

    ImageBackground: {
      width: '100%',
      height: '100%',
      position: 'absolute'
    } as ImageStyle,

    InnerContainer: {
      marginTop: Device.horizontalScale(43)
    } as ViewStyle,

    ProgressBar: {
      height: 8,
      backgroundColor: colors.palette.green03,
    } as ViewStyle,

    ProgressDone: {
      backgroundColor: colors.palette.orangeEB,
    } as ViewStyle,

    CrossIcon: {
      alignSelf: 'flex-end',
      top: 8,
      right: 12
    } as ViewStyle,

    LastScreenButton: {
      height: 44,
      width: Device.screenWidth - 64,
      alignSelf: 'center',
      bottom: 66,
      backgroundColor: colors.palette.green22,
      borderColor: colors.palette.green22,
    } as ViewStyle,

    LastScreenButtonText: {
      fontSize: 14,
      lineHeight: 17,
      color: colors.palette.white
    } as TextStyle,

    FirstScreenButtonContainer: {
      bottom: 40,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: 32,
    } as ViewStyle,

    SkipTutorial: {
      color: colors.palette.white,
      fontSize: 16,
      lineHeight: 20,
      letterSpacing: 0.5
    } as TextStyle,

    StartLearnButton: {
      alignSelf: 'center',
      shadowColor: colors.palette.shadowColor,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 6,
    } as ViewStyle,

    SlideButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      bottom: Device.horizontalScale(180),
      paddingHorizontal: 13,
    } as ViewStyle,

    PreviousButton: {
      transform: [{ rotate: '-180deg' }]
    } as ViewStyle,
  })
