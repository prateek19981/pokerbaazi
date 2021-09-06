import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  MH: {
    marginHorizontal: 6,
  },

  Thumbnail: {
    height: 140,
    width: 267,
    borderRadius: 4
  } as ImageStyle,

  DetailContainer: {
    flexDirection: 'row',
    marginLeft: 2,
    justifyContent: 'space-between',
    alignContent: 'center',
    marginTop: 9,
    alignItems: 'center',
  } as ViewStyle,

  Tag: {
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 4.5,
    backgroundColor: colors.palette.greyE1E,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    marginRight: 6,
    lineHeight: 15,
    fontSize: 10,
  } as TextStyle,

  Duration: {
    fontSize: 12,
    textAlignVertical: 'center'
  } as TextStyle,

  Title: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.bold,
    marginLeft: 2,
    marginTop: 12,
    maxWidth: 267,
  } as TextStyle

})
