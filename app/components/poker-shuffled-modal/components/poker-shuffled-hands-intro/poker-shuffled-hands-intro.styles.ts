import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.blue36B,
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
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 25,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red331,
    textAlign: 'center',
    fontSize: 25,
  } as TextStyle,

})
