import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.greyE1,
    height: 70,
  } as ViewStyle,

  ThumbnailContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  QuizThumbnailPL: {
    paddingLeft: 12
  } as ViewStyle,

  Thumbnail: {
    height: 48,
    width: 48
  } as ViewStyle,

  VideoThumbnail: {
    width: 70,
    height: 70,
    backgroundColor: colors.palette.black
  } as ViewStyle,

  Image: {
    borderRadius: 4,
    width: '100%',
    height: '100%'
  } as ImageStyle,

  LabelsContainer: {
    flex: 1,
    marginTop: 8,
    marginLeft: 16,
    paddingRight: 20
  } as ViewStyle,

  UpcomingContainer: {
    width: 62,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    borderRadius: 2,
    backgroundColor: colors.palette.blueA2
  } as ViewStyle,

  UpcomingLabel: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '400',
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  CenterContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  } as ViewStyle,

  ItemTitle: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    fontFamily: fonts.regular,
    color: colors.palette.grey41,
    flex: 1
  } as TextStyle,

  ItemTypeArrowContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ItemTypeContainer: {
    width: 42,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    marginHorizontal: 13,
    borderRadius: 2,
    backgroundColor: colors.palette.grey40
  } as ViewStyle,

  ItemTypeLabel: {
    textTransform: 'capitalize',
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    fontFamily: fonts.regular,
    color: colors.palette.blue28
  } as TextStyle,

  ArrowIcon: {
    transform: [{ rotate: '-180deg' }]
  } as ImageStyle,

  ChapterTitle: {
    fontSize: 14,
    lineHeight: 17,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey41
  } as TextStyle
})
