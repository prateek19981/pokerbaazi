import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ParentContainer: {
    paddingBottom: 24
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.white004,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ImageContainer: {
    width: 32,
    height: 32,
    marginRight: 8
  } as ImageStyle,

  ImageStyle: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  } as ImageStyle,

  TextContainer: {
    width: 256,
    overflow: 'hidden'
  } as ViewStyle,

  TextStyle: {
    color: colors.palette.greyF29,
    fontSize: 12
  } as TextStyle,

  BoldTextStyle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  NoResultImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  } as ImageStyle
})
