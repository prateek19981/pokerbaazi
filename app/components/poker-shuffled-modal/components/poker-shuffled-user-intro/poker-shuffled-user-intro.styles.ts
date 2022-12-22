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
    height: 270,
    left: 0,
    right: 0,
    bottom: 0
  } as ImageStyle,

  TitleImage: {
    height: 75,
    width: 192,
    alignSelf: 'center',
    marginBottom: 10
  } as ImageStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 20
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red331,
    textAlign: 'center',
    fontSize: 20
  } as TextStyle,

  Spacing: {
    marginTop: 50
  } as ViewStyle,

})
