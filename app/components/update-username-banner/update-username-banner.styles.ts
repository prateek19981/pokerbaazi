import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const WIDTH = Device.screenWidth - 32
const HEIGHT = WIDTH * 133 / 348

export const styles = StyleSheet.create({

  Container: {
    backgroundColor: colors.palette.white,
    alignItems: 'center',
  } as ViewStyle,

  MainContainer: {
    borderRadius: 22,
    height: HEIGHT,
    width: WIDTH,
    padding: 0,
    overflow: 'hidden',
  } as ViewStyle,

  BackgroundImage: {
    borderRadius: 22,
    height: '100%',
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'space-between'
  } as ImageStyle,

  SubContainer: {
    flexDirection: 'row',
    padding: 16
  } as ViewStyle,

  AvatarBackgroundImage: {
    height: 65,
    width: 65,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  AvatarImage: {
    height: 50,
    width: 50,
    borderRadius: 25
  } as ImageStyle,

  ContentContainer: {
    flex: 1,
    marginHorizontal: 12,
  } as ViewStyle,

  ChangeUsernameTitleText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  UsernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  } as ViewStyle,

  UsernameBackground: {
    backgroundColor: colors.palette.blue0718,
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 40,
    flex: 1,
  } as ViewStyle,

  UsernameText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white,
  } as TextStyle,

  CurrentUsernameText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  FooterContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue0716
  } as ViewStyle,

  Button: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10
  } as ViewStyle,

  ButtonTitle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.semibold,
  },

  Divider: {
    height: '100%',
    borderRightWidth: 1,
    borderColor: colors.palette.grey113,
  } as ViewStyle

})
