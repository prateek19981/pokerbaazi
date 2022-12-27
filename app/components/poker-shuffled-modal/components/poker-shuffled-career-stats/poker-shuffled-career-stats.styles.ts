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

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 28,
  } as TextStyle,

  NoteText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 12,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 20,
    textAlign: 'left',
    marginLeft: 10,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    fontSize: 34,
    width: 134,
    textAlign: 'right'
  } as TextStyle,

  StatsContainer: {
    alignSelf: 'center'
  } as ViewStyle,

  StatsItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10
  } as ViewStyle,

  StatsImage: {
    height: 50,
    width: 50,
    marginRight: 10,
  } as ImageStyle
})
