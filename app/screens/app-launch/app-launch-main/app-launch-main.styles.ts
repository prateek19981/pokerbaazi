import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'

export const BORDER_RADIUS = 16
const SPLASH_IMAGE_WIDTH = Device.screenWidth
const SPLASH_IMAGE_HEIGHT = SPLASH_IMAGE_WIDTH * 1133 / 510
export const LOGO_WIDTH = 158
export const LOGO_HEIGHT = 44

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.inverseWhiteBlackColor,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SplashContainer: {
    ...StyleSheet.absoluteFillObject,
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black09,
  },

  SplashImage: {
    width: SPLASH_IMAGE_WIDTH,
    height: SPLASH_IMAGE_HEIGHT,
  },

  ProgressContainer: {
    position: 'absolute',
    bottom: Device.insetBottom + 40,
    alignItems: 'center'
  } as ViewStyle,

  ProgressText: {
    color: colors.inverseBlackWhiteColor,
    marginBottom: 10,
    fontSize: 16,
    fontFamily: fonts.regular,
  } as TextStyle,

  ContainerProgress: {
    borderRadius: 7,
    borderColor: colors.palette.orange505,
    backgroundColor: isDark ? colors.palette.black38 : colors.palette.whiteD3,
    height: 4,
  },

  Progress: {
    height: 4,
    borderRadius: 7,
    backgroundColor: colors.palette.orange505,
  },

  RetryContainer: {
    backgroundColor: colors.palette.green04,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
    marginTop: 34,
    width: 200,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RetryText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  SuccessFailedContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: Device.screenWidth,
    height: Device.screenHeight,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
  } as ViewStyle,

  NoInternetLottie: {
    height: 240,
    width: 240,
  },

  LoadingLottie: {
    height: 200,
    width: 200,
  },

  LogoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    transform: [{ translateY: 0 }]
  } as ViewStyle,

  LogoStyle: {
    width: LOGO_WIDTH,
    height: LOGO_HEIGHT,
  },

  SubLogoText: {
    fontSize: 16,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

})
