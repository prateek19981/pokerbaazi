import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.red6AB,
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ImageStyle,

  BackgroundImageContainer: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  BackgroundAvatarImage: {
    position: 'absolute',
    height: 300,
    width: 300,
  } as ImageStyle,

  AvatarBackgroundContainer: {
    position: 'absolute',
    height: 150,
    width: 150,
    transform: [{ scaleX: 0.9 }]
  } as ViewStyle,

  AvatarBackground: {
    position: 'absolute',
    top: 20,
    height: 150,
    width: 150,
    backgroundColor: colors.palette.red891,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  Avatar: {
    marginTop: 40,
    height: 120,
    width: 120,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    marginHorizontal: 100,
    marginTop: 0
  } as ViewStyle,

  UnderlineEnds: {
    height: 9,
    width: 9,
    backgroundColor: colors.palette.red891,
    top: -4,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.black282,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedTextUsername: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 36,
    paddingHorizontal: 34,
  } as TextStyle,

})
