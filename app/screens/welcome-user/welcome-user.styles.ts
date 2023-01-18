import { Device } from "@baazi-games/rn-utils-device"
import { colors, fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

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

  UnderstandPokerText: {
    fontSize: 16,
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
    zIndex: 8
  },

  ProPlayerAvatar: {
    position: 'absolute',
    width: Device.screenWidth / 2.5,
    height: 200,
    marginRight: 10,
    zIndex: 8
  },

  BegPlayerButton: {
    width: Device.screenWidth / 2.5,
    height: 250,
    marginTop: 100,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },

  ProPlayerButton: {
    width: Device.screenWidth / 2.5,
    height: 250,
    marginTop: 100,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },

  ZIndex: {
    zIndex: 10
  },

  ButtonText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    marginTop: 20
  },

  ArrowNext: {
    width: 80,
    height: 30,
    marginTop: 10
  },

  MainArrowLottie: {
    alignSelf: 'flex-start',
    height: 140,
    marginLeft: 25,
    transform: [{ rotate: '13deg' }],
  }
})
