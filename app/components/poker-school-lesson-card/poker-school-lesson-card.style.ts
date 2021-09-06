import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    alignContent: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey4E4,
    flexDirection: 'row',
  } as ViewStyle,

  Thumbnail: {
    height: 85,
    width: 85,
    borderRadius: 4,
  } as ImageStyle,

  DetailContainer: {
    flex: 1,
    marginLeft: 15,
  } as ViewStyle,

  LessonTitle: {
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  LessonNumber: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey99
  } as TextStyle,

  Duration: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41,
    marginTop: 12
  } as TextStyle,
})
