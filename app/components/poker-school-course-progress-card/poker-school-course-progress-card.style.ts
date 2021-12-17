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

  ImageContainer: {
    height: 85,
    width: 85,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: colors.palette.black
  } as ViewStyle,

  Thumbnail: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  DetailContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'space-between'
  } as ViewStyle,

  LessonTitle: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.grey41,
    marginBottom: 4
  } as TextStyle,

  LessonNumber: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black41
  } as TextStyle,

  ContainerProgress: {
    height: 4,
    borderRadius: 20,
    backgroundColor: colors.palette.grayE4,
    marginBottom: 2
  } as ViewStyle,

  Progress: {
    backgroundColor: colors.palette.blue06,
  } as ViewStyle,

  UpdateStatusProgress: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.black41
  },
})
