import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 50

export const styles = StyleSheet.create({
  ...commonShuffledStyles,

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,

  TextWhite: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 32,
  } as TextStyle,

  TextWhiteBold: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 32,
  } as TextStyle,

  GradientBold72: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 72,
    lineHeight: 82
  },
  AvatarContainerWithBackground: {
    width: CIRCULAR_BACKGROUND_WIDTH - 100,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    overflow: 'hidden',
    borderRadius: CIRCULAR_BACKGROUND_WIDTH,
    // backgroundColor: colors.palette.black,
  } as ViewStyle,
  Marker: {
    height: 25,
    width: 16,
    marginRight: 10,
  } as ImageStyle,

})
