import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 37
const AVATAR_WIDTH = WIDTH - 250
export const gradientTextColor = [colors.palette.blue02, colors.palette.blue204]
export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  LineContainer: { flexDirection: 'row', width: 0, overflow: 'hidden', alignSelf: 'center' } as ViewStyle,
  SuitStyle: { width: 19, height: 18, resizeMode: 'contain' } as ImageStyle,
  SuitInvertedStyle: { width: 19, height: 18, resizeMode: 'contain', transform: [{ rotate: 180 + 'deg' }] } as ImageStyle,
  DoubleSuitStyle: { width: 25, height: 12, resizeMode: 'contain' } as ImageStyle,
  Line: {
    flex: 1,
    height: 2,
    alignSelf: 'center',
    backgroundColor: colors.palette.orangeDark,
  } as ViewStyle,
  LineChalk: {
    flex: 1,
    height: 2,
    alignSelf: 'center',
    backgroundColor: colors.palette.chalk,
  } as ViewStyle,

  LakhpatiFirstContainer: { marginTop: 40 } as ViewStyle,
  LakhpatiDetailsContainer: { marginTop: 20 } as ViewStyle,

  GradientBold: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: Math.min(43, 43 * HEIGHT_SCALE),
    lineHeight: Math.min(43, 43 * HEIGHT_SCALE),
  } as TextStyle,
  TextWhiteMedium41: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: Math.min(30, 30 * HEIGHT_SCALE),
    lineHeight: Math.min(30, 30 * HEIGHT_SCALE),
  } as TextStyle,

  // lakhpatis
  TextWhiteMedium48: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: Math.min(43, 43 * HEIGHT_SCALE),
    lineHeight: Math.min(43, 43 * HEIGHT_SCALE),
  } as TextStyle,
  TextBlueMedium48: {
    color: colors.palette.blueLight,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: Math.min(43, 43 * HEIGHT_SCALE),
    lineHeight: Math.min(43, 43 * HEIGHT_SCALE),
  } as TextStyle,

  DecoratorBottomRight: { position: 'absolute', bottom: 0, right: 4, width: 31, height: 150, resizeMode: 'contain' } as ViewStyle,
  DecoratorTopLeft: { position: 'absolute', top: 0, left: 4, width: 31, height: 150, resizeMode: 'contain' } as ViewStyle,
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
