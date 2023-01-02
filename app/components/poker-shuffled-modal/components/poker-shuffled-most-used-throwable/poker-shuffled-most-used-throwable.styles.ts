import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.blue36B,
    paddingBottom: 120,
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 270
  } as ImageStyle,

  EmojiBackground: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 272,
    width: 272,
  } as ViewStyle,

  Emoji: {
    height: 200,
    width: 200,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    marginHorizontal: 70,
    marginTop: 0,
    marginBottom: 10,
  } as ViewStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red331,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

})
