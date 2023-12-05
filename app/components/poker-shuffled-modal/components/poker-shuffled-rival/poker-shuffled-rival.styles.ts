import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 50
const AVATAR_WIDTH = WIDTH - 250
const TITLE_TEXT_WIDTH = WIDTH - 80

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  IconStyle: { height: '100%', width: '100%' },
  DecoratorBottomLeft: { position: 'absolute', bottom: 0, left: 4, width: Math.min(31, 31 * HEIGHT_SCALE), height: Math.min(150, 150 * HEIGHT_SCALE), resizeMode: 'contain' } as ViewStyle,
  DecoratorTopRight: { position: 'absolute', top: 0, right: 4, width: Math.min(31, 31 * HEIGHT_SCALE), height: Math.min(150, 150 * HEIGHT_SCALE), resizeMode: 'contain' } as ViewStyle,
  DescriptionAbsoluteContainer: { position: 'absolute', alignSelf: 'center' } as ViewStyle,
  DecriptionContainer: { height: 120 } as ViewStyle,
  TitlePatternContainer: { width: '100%', aspectRatio: 8.6, justifyContent: 'center', alignItems: 'center', marginBottom: 13 } as ViewStyle,
  TitlePattern: {
    width: '100%',
    aspectRatio: 8.6,
    position: 'absolute',
    resizeMode: 'contain',
    backgroundColor: colors.palette.chalk,
  } as ImageStyle,
  TitlePatternText: {
    color: colors.palette.purple,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 22,
    width: TITLE_TEXT_WIDTH,
  } as TextStyle,

  Description: {
    color: colors.palette.black00,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 18,
  } as ImageStyle,

  DescriptionHighlighted: {
    color: colors.palette.chalk,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 18,
  } as TextStyle,

  UsernameHighlightedOrange: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 28,
  } as TextStyle,

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,

  RotatingImageBackground: {
    position: 'absolute',
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
  } as ImageStyle,

  AvatarContainerWithBackground: {
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  } as ViewStyle,

  AvatarContainer: {
    position: 'absolute',
    width: AVATAR_WIDTH,
    aspectRatio: 1,
    borderRadius: 100,
    backgroundColor: colors.palette.black,
  } as ImageStyle,

  MaskViewContainer: { flex: 1, height: '100%', flexDirection: 'row' },

})
