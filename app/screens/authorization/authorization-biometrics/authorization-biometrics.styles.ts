import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: Device.screenWidth,
    height: Device.screenHeight,
    backgroundColor: colors.palette.black00,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
    zIndex: 20,
  } as ViewStyle,

  UserContainer: {
    alignItems: 'center'
  } as ViewStyle,

  WelcomeBackText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 20,
  } as TextStyle,

  UsernameText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 26,
    marginTop: 10,
  } as TextStyle,

  UserAvatarContainer: {
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  UserAvatar: {
    height: 150,
    width: 150,
  },

  UserAvatarLottieContainer: {
    position: 'absolute',
  },

  UserAvatarLottie: {
    height: 220,
    width: 220,
  },

  BiometricLottieContainer: {
    marginTop: 40,
  } as ViewStyle,

  BiometricLottie: {
    height: 120,
    width: 120,
  },

  BackgroundImage: {
    position: 'absolute',
    width: Device.screenWidth,
    height: Device.screenHeight,
  }

})
