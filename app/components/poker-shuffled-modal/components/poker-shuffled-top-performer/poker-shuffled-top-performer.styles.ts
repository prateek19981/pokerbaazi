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
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -160,
    marginBottom: 60,
  } as ImageStyle,

  BackgroundAvatarRays: {
    position: 'absolute',
    width: 300,
    height: 300,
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

  AvatarContainer: {
    height: 120,
    width: 120,
    borderRadius: 60,
    marginTop: 2,
    overflow: 'hidden',
  } as ViewStyle,

  Avatar: {
    height: 124,
    width: 124,
    marginTop: -2,
    marginLeft: -2
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 25,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.yellowEAF,
    textAlign: 'center',
    fontSize: 25,
  } as TextStyle,

})
