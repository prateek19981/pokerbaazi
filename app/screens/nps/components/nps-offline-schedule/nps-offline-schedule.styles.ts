import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const aspectRatio = 360 / 411

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.grey08,
    marginBottom: 24,
    paddingBottom: 16
  } as ViewStyle,

  RoundDetailsContainer: {

  } as ViewStyle,

  ListHeaderTopContainer: {
    height: 112,
    width: WIDTH,
    marginTop: 8
  } as ViewStyle,

  ListHeaderContainer: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  SubHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16
  } as ViewStyle,

  SubHeader: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
    fontFamily: fonts.semibold,
    paddingLeft: 16,
    paddingRight: 16
  } as TextStyle,

  Header: {
    fontFamily: fonts.bold,
    color: colors.palette.yellowF7,
    fontSize: 32
  } as TextStyle,

  SubHeaderHowItWorksContainer: {
    backgroundColor: colors.palette.white008,
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderRadius: 100,
    marginLeft: 4
  } as ViewStyle,

  SubHeaderHowItWorks: {
    color: colors.palette.greyF2,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    marginRight: 4
  } as TextStyle,

  ListSeparator: {
    height: 16
  } as ViewStyle
})
