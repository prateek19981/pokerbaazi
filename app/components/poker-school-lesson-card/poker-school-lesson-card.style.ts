import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    maxHeight: 115,
    alignContent: 'center',
    paddingVertical: 15,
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
    paddingRight: 10
  } as ViewStyle,

  Duration: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41,
    marginTop: 12,
  } as TextStyle,

  BlankView: { flex: 1 } as ViewStyle
})
