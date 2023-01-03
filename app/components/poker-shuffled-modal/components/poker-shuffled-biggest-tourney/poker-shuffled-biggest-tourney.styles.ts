import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { ImageStyle } from 'react-native-fast-image'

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

  BackgroundTrophyImage: {
    height: 250,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  TrophyBackgroundContainer: {
    position: 'absolute',
    height: 130,
    width: 130,
    transform: [{ scaleX: 0.9 }]
  } as ViewStyle,

  TrophyBackground: {
    position: 'absolute',
    height: 130,
    width: 130,
    backgroundColor: colors.palette.red891,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  Trophy: {
    height: 150,
    width: 150,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.black282,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedTextAmount: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 36,
    paddingHorizontal: 34,
    marginVertical: 10,
  } as TextStyle,

  Underline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 1,
    backgroundColor: colors.palette.red891,
    marginHorizontal: 50,
    marginBottom: 30
  } as ViewStyle,

  UnderlineEnds: {
    height: 9,
    width: 9,
    backgroundColor: colors.palette.red891,
    top: -4,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,
})
