import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 70
export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  IconStyle: {
    height: '100%',
    width: '100%'
  },
  TrianglesBottomRight: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  } as ViewStyle,

  TrianglesTopLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    transform: [{ rotate: 180 + 'deg' }],
  } as ViewStyle,

  Marker: {
    height: 25,
    width: 16,
    marginRight: 10,
  } as ImageStyle,

  MedalStyle: {
    height: 118,
    width: 105,
  } as ImageStyle,

  MedalContainer: {
    position: 'absolute',
    alignSelf: 'center',
    height: 120,
    marginTop: 10,
    aspectRatio: 1,
    alignItems: 'center',
  } as ViewStyle,

  Triangle: {
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderLeftWidth: 16,
    borderBottomWidth: 16,
    borderLeftColor: colors.transparent,
    borderBottomColor: colors.palette.orangeE5, // Change color as needed
  },

  DescriptionContainer: {
    alignItems: 'center',
  } as ViewStyle,

  BlueBox: {
    height: 140,
    minWidth: 273,
    maxWidth: WIDTH - 30,
    backgroundColor: colors.palette.blue001,
    borderWidth: 1,
    borderColor: colors.palette.orangeE5,
    marginTop: 90,
    paddingBottom: 10,
  } as ViewStyle,

  UserDefaultStyle: {
    height: "100%",
    width: "100%",
    resizeMode: 'contain'
  } as ImageStyle,

  RotatingImageBackground: {
    position: 'absolute',
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
  } as ImageStyle,

  UserDefaultWithRotatingBackground: {
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  } as ViewStyle,

  UserDefaultContainer: {
    position: 'absolute',
    height: CIRCULAR_BACKGROUND_WIDTH * 0.5,
    aspectRatio: 1,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  TitleWin: {
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 20,
    lineHeight: 23,
  } as TextStyle,

  ContentContainer: { justifyContent: 'center', alignItems: 'center', marginTop: -25 } as ViewStyle,

})
