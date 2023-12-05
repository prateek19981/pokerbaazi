import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
const TITLE_TEXT_WIDTH = WIDTH - 80

export const styles = StyleSheet.create({
  TitlePatternContainer: { width: '100%', aspectRatio: 8.6, justifyContent: 'center', alignItems: 'center', marginBottom: 13 } as ViewStyle,

  TitlePatternChalk: {
    width: '100%',
    aspectRatio: 8.6,
    position: 'absolute',
    resizeMode: 'contain',
    backgroundColor: colors.palette.chalk,
  } as ImageStyle,
  TitlePatternBlue: {
    width: '100%',
    aspectRatio: 8.6,
    position: 'absolute',
    resizeMode: 'contain',
    backgroundColor: colors.palette.blue02,
  } as ImageStyle,
  TitlePatternPurple: {
    width: '100%',
    aspectRatio: 8.6,
    position: 'absolute',
    resizeMode: 'contain',
    backgroundColor: colors.palette.purple,
  } as ImageStyle,
  TitlePatternOrange: {
    width: '100%',
    aspectRatio: 8.6,
    position: 'absolute',
    resizeMode: 'contain',
    backgroundColor: colors.palette.orangeE5,
  } as ImageStyle,

  TitlePatternPurpleText: {
    color: colors.palette.purple,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 22,
    width: TITLE_TEXT_WIDTH,
  } as TextStyle,
  TitlePatternOrangeText: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 22,
    width: TITLE_TEXT_WIDTH,
  } as TextStyle,
  TitlePatternChalkText: {
    color: colors.palette.chalk,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 22,
    width: TITLE_TEXT_WIDTH,
  } as TextStyle,
  TitlePatternBlueText: {
    color: colors.palette.blue02,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 22,
    width: TITLE_TEXT_WIDTH,
  } as TextStyle,
})
