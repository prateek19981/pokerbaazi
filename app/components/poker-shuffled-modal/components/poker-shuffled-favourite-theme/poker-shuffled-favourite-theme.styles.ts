import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingTop: 170,
    backgroundColor: colors.palette.redE55,
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 270
  } as ImageStyle,

  ThemeContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
    width: 300,
  } as ViewStyle,

  ThemeBackgroundContainer: {
    position: 'absolute',
    height: 140,
    width: 140,
    transform: [{ scaleX: 0.9 }]
  } as ViewStyle,

  ThemeBackground: {
    position: 'absolute',
    height: 140,
    width: 140,
    backgroundColor: colors.palette.blue041,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  Theme: {
    height: 150,
    width: 150,
  } as ImageStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,

  Underline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    height: 1,
    backgroundColor: colors.palette.red6AB,
    marginHorizontal: 70,
    marginBottom: 20
  } as ViewStyle,

  UnderlineEnds: {
    height: 9,
    width: 9,
    backgroundColor: colors.palette.red6AB,
    top: -4,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.blue36B,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

})
