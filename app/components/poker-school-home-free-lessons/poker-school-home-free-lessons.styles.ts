import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: 6,
  } as ViewStyle,

  ImageContainer: {
    height: 140,
    width: 267,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.greyEBF
  } as ViewStyle,

  Thumbnail: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  PlayIcon: {
    position: 'absolute',
  } as ViewStyle,

  DetailContainer: {
    flexDirection: 'row',
    marginLeft: 2,
    justifyContent: 'space-between',
    alignContent: 'center',
    marginTop: 9,
    alignItems: 'center',
  } as ViewStyle,

  TagContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  Tag: {
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 4.5,
    backgroundColor: colors.palette.greyE1E,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 12,
    lineHeight: 15,
    fontSize: 10,
    color: colors.palette.grey41,
  } as TextStyle,

  Duration: {
    color: colors.palette.grey41,
    fontSize: 10,
    lineHeight: 15,
    textAlignVertical: 'center',
  } as TextStyle,

  Title: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    marginLeft: 2,
    marginTop: 12,
    maxWidth: 267,
    color: colors.palette.grey41,
  } as TextStyle,
})
