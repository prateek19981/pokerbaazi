import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    maxHeight: 113.5,
    alignContent: 'center',
    paddingTop: 12.5,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey4E4,
    flexDirection: 'row',
  } as ViewStyle,

  ImageContainer: {
    height: 85,
    width: 85,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black
  } as ViewStyle,

  Thumbnail: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  PlayIcon: {
    position: 'absolute',
  } as ViewStyle,

  DetailContainer: {
    flex: 1,
    marginLeft: 15,
  } as ViewStyle,

  LessonTitle: {
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  LessonNumber: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey99,
  } as TextStyle,

  Status: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 10,
  } as ViewStyle,

  Duration: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41,
  } as TextStyle,

  DurationWithoutViewMore: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41,
    marginTop: 12,
  } as TextStyle,

  BlankView: { flex: 1 } as ViewStyle,

  ViewMore: {
    alignSelf: 'flex-end',
    fontSize: 9,
    lineHeight: 12,
    marginTop: 4,
    backgroundColor: colors.palette.greyE1E,
    paddingHorizontal: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as TextStyle,

  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TickIcon: {
    marginRight: 5,
  } as ViewStyle,
})
