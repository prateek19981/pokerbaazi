import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.red801,
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ImageStyle,

  BackgroundAvatarImage: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  EmojiBackgroundContainer: {
    position: 'absolute',
    height: 130,
    width: 130,
    transform: [{ scaleX: 0.9 }]
  } as ViewStyle,

  EmojiBackground: {
    position: 'absolute',
    height: 130,
    width: 130,
    backgroundColor: colors.palette.red6AB,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  Emoji: {
    height: 250,
    width: 250,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.red6AB,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red6AB,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

})
