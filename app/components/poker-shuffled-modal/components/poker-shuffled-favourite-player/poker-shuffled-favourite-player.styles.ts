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

  BackgroundContainer: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BackgroundAvatarRays: {
    position: 'absolute',
    height: 300,
    width: 300,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  BackgroundAvatarChip: {
    position: 'absolute',
    height: 200,
    width: 200,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 7,
  } as ImageStyle,

  Avatar: {
    height: 120,
    width: 120,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.red6AB,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    marginHorizontal: 100,
  } as ViewStyle,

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

  HighlightedTextUsername: {
    fontFamily: fonts.bold,
    color: colors.palette.red6AB,
    textAlign: 'center',
    fontSize: 36,
    paddingHorizontal: 34,
    marginTop: 10,
  } as TextStyle,

})
