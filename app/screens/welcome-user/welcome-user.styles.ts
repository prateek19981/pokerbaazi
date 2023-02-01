import { Device } from "@baazi-games/rn-utils-device"
import { colors, fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blueE47,
    overflow: 'hidden'
  } as ViewStyle,

  Circle1: {
    position: 'absolute',
    top: Device.screenHeight / 2,
    left: 50 * Device.tableScale
  },

  Circle2: {
    position: 'absolute',
    top: Device.screenHeight / 5,
    left: Device.screenWidth / 4.8
  },

  Arc: {
    position: 'absolute',
    top: 0,
    right: -60 * Device.tableScale,
    transform: [{ rotate: '-10deg' }]
  },

  WelcomeText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  PokerbaaziImage: {
    width: Device.screenWidth / 1.5,
    height: 55,
    marginTop: 10
  },

  Divider: {
    width: Device.screenWidth / 2.1,
    marginTop: 10,
    height: 1,
    backgroundColor: colors.palette.greyD9,
    opacity: 0.3
  },

  BiggestPlatformText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    opacity: 0.75,
    marginTop: 5 * Device.tableScale,
  },

  UnderstandPokerText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginTop: 40
  } as TextStyle,

  Flex: {
    flexDirection: 'row',
    marginTop: -20,
    marginBottom: 30,
  } as ViewStyle,

  BegPlayerAvatar: {
    position: 'absolute',
    width: Device.screenWidth / 2.5,
    height: 200,
    marginLeft: 10,
    zIndex: 8,
  },

  ProPlayerAvatar: {
    position: 'absolute',
    width: Device.screenWidth / 2.5,
    height: 200,
    marginRight: 10,
    zIndex: 8,
  },

  BegPlayerButton: {
    width: Device.screenWidth / 2.5,
    height: Device.screenWidth / 2.3,
    marginTop: 135,
    marginBottom: 10,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  ProPlayerButton: {
    width: Device.screenWidth / 2.5,
    height: Device.screenWidth / 2.3,
    marginTop: 135,
    marginBottom: 10,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },

  Center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ZIndex: {
    zIndex: 10,
  },

  ButtonText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    marginTop: 20
  },

  ButtonSubtitleText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    letterSpacing: 0.2,
    marginVertical: 5
  },

  ArrowNext: {
    width: 70 * Device.tableScale,
    height: 26,
    marginTop: 10
  },

  MainArrowLottie: {
    alignSelf: 'flex-start',
    height: 140,
    marginLeft: Device.isIOS ? 30 * Device.tableScale : 43 * Device.tableScale,
    transform: [{ rotate: '13deg' }],
    marginTop: Device.isIOS ? -4 : 0
  }
})
