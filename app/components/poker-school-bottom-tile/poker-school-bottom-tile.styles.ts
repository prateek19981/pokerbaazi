import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.greyE1,
    height: 70,
    paddingRight: 20
  } as ViewStyle,

  ContentContainer: {
    flex: 0.8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  Image: {
    height: 70,
    width: 70
  } as ImageStyle,

  Title: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 10,
    lineHeight: 12,
    paddingHorizontal: 18
  } as TextStyle,

  SubTitle: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  ArrowIcon: {
    transform: [{ rotate: '-180deg' }]
  } as ImageStyle,

  BottomTileThumbnail: {
    height: 70,
    width: 70
  } as ViewStyle,

  BottomTileTextContainer: {
    flex: 1,
    paddingHorizontal: 18
  } as ViewStyle,

  BottomTileTitle: {
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  BottomTileDescription: {
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,
})
