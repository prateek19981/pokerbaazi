import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.redE55,
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ImageStyle,

  BackgroundAvatarRaysContainer: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -200,
    marginBottom: 40,
  } as ViewStyle,

  BackgroundAvatarRays: {
    position: 'absolute',
    height: 240,
    width: 240,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  Avatar: {
    marginTop: 60,
    height: 80,
    width: 80,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    marginHorizontal: 100,
  } as ViewStyle,

  UnderlineEnds: {
    height: 9,
    width: 9,
    backgroundColor: colors.palette.yellowEAF,
    top: -4,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.yellowEAF,
    textAlign: 'center',
    fontSize: 26,
  } as TextStyle,

  HighlightedTextUsername: {
    fontFamily: fonts.bold,
    color: colors.palette.yellowEAF,
    textAlign: 'center',
    fontSize: 36,
    paddingHorizontal: 34,
  } as TextStyle,

})
