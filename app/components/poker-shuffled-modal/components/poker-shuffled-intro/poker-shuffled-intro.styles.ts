import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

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

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.black282,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    height: 1,
    backgroundColor: colors.palette.red891,
    marginHorizontal: 50
  } as ViewStyle,

  UnderlineEnds: {
    height: 9,
    width: 9,
    backgroundColor: colors.palette.red891,
    top: -4,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,
})
