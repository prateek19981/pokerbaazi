import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

const BUTTON_RATIO = 52 / 333
const BUTTON_HORIZONTAL_MARGIN = 32
const BUTTON_WIDTH = Device.screenWidth - (BUTTON_HORIZONTAL_MARGIN * 2)
const BUTTON_HEIGHT = BUTTON_WIDTH * BUTTON_RATIO

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Modal: {
      justifyContent: 'center',
    } as ViewStyle,

    Container: {
      backgroundColor: colors.loaderColor,
      height: '100%',
      justifyContent: 'space-between',
    } as ViewStyle,

    ImageContainer: {
      width: '100%',
      height: '100%',
      position: 'absolute'
    } as ViewStyle,

    ImageBackground: {
      width: '100%',
      height: '100%',
      position: 'absolute'
    } as ImageStyle,

    ImageHeader: {
      width: '100%',
      height: 68,
      position: 'absolute',
      marginTop: Device.horizontalScale(38),
    } as ImageStyle,

    InnerContainer: {
      flex: 1,
      marginTop: Device.horizontalScale(38)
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
      top: Device.horizontalScale(8),
      right: Device.verticalScale(12)
    } as ViewStyle,

    LastScreenButton: {
      height: 44,
      width: Device.screenWidth - 64,
      alignSelf: 'center',
      bottom: 40,
      backgroundColor: colors.palette.green22,
      borderColor: colors.palette.green22,
    } as ViewStyle,

    LastScreenButtonText: {
      fontSize: 14,
      lineHeight: 17,
      color: colors.palette.white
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
      marginHorizontal: BUTTON_HORIZONTAL_MARGIN,
      bottom: Device.horizontalScale(30),
    } as ViewStyle,

    StartTutorialImage: {
      height: BUTTON_HEIGHT,
      width: BUTTON_WIDTH,
    },

    SlideButtonContainer: {
      width: Device.screenWidth,
      bottom: Device.horizontalScale(150),
      alignContent: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    } as ViewStyle,

    SlideButtonTextContainer: {
      width: Device.screenWidth,
      height: 48,
      bottom: Device.horizontalScale(150),
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 7,
    } as ViewStyle,

    PreviousButton: {
      transform: [{ rotate: '-180deg' }]
    } as ViewStyle,

    SlideButtonInnerContainer: {
      height: 50,
      width: 50,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,
  })
