import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  Card: {
    height: 156,
    borderRadius: 15,
    overflow: 'hidden',
    marginVertical: 6,
  } as ViewStyle,

  BackgroundImage: {
    width: '100%',
    height: '100%',
  } as ViewStyle,

  ContentContainer: {
    paddingTop: 24,
    paddingLeft: 24
  } as ViewStyle,

  Title: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    fontSize: 24,
    color: colors.palette.greyFE,
    lineHeight: 32
  } as TextStyle,

  SubTitle: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    fontSize: 16,
    color: colors.palette.greyFE,
    lineHeight: 24
  } as TextStyle,

  PlayNowButton: {
    flexDirection: 'row',
    width: 131,
    height: 40,
    marginTop: 12,
    alignItems: 'center',
    borderRadius: 4
  } as ViewStyle,

  PlayNowText: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    fontSize: 15,
    color: colors.palette.white,
    lineHeight: 16,
    marginLeft: 16,
    marginRight: 15
  } as TextStyle,

  ArrowIcon: {
    transform: [{ rotate: '-180deg' }]
  } as ImageStyle,

  ImageDesign: {
    borderRadius: 10
  } as ImageStyle,
})
