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
  },

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 20,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 25,
  } as TextStyle,

  HeroesContainer: {
    alignSelf: 'center'
  } as ViewStyle,

  HeroItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  AvatarImageContainer: {
    height: 60,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    marginLeft: 10,
  } as ImageStyle,

  BackgroundAvatarImage: {
    position: 'absolute',
    height: 60,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  AvatarImage: {
    height: 30,
    width: 30,
  } as ImageStyle
})
