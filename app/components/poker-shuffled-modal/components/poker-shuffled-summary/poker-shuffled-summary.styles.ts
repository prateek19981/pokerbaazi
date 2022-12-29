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

  BackgroundImageContainer: {
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  BackgroundAvatarImage: {
    position: 'absolute',
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  AvatarBackgroundContainer: {
    position: 'absolute',
    height: 160,
    width: 160,
    transform: [{ scaleX: 0.9 }],
  } as ViewStyle,

  AvatarBackground: {
    position: 'absolute',
    height: 160,
    width: 160,
    backgroundColor: colors.palette.red891,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  YourRecap: {
    height: 65,
    width: 127,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
    marginTop: 20,
  } as TextStyle,

  Underline: {
    marginTop: 30
  } as ViewStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 15,
    flex: 0.5,
    textAlign: 'right',
    marginRight: 20,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.yellowEAF,
    fontSize: 24,
    flex: 0.5,
  } as TextStyle,

  StatsItemContainer: {
    width: '100%',
    flexDirection: 'row',
    marginVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center'
  } as ViewStyle,

})
