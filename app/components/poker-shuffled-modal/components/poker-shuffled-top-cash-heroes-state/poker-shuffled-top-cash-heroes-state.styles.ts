import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { ImageStyle } from 'react-native-fast-image'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.blue36B,
  } as ViewStyle,

  BackgroundImageContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  BackgroundImage: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 20,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.redE55,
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
