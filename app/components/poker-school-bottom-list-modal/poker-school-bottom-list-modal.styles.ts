import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalStyle: {
    bottom: 0
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  ModalContentsContainer: {
    flex: 1
  } as ViewStyle,

  CloseButtonContainer: {
    marginTop: 12,
    borderTopWidth: 3,
    borderColor: colors.palette.gray7A,
    alignSelf: 'center',
    opacity: 0.2,
    width: 40,
    marginBottom: 30
  } as ViewStyle,

  CourseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    marginHorizontal: 25
  } as ViewStyle,

  CourseHeaderText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey41
  } as TextStyle,

  PlaylistModal: {
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
  } as ViewStyle,

  Image: {
    height: 70,
    width: 70
  } as ImageStyle,

  ContentContainer: {
    // paddingHorizontal: 25,
  } as ViewStyle,

  ListItemSeparator: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.grey4E4,
    opacity: 0.6,
    marginHorizontal: 25
  } as ViewStyle,

  CourseQuizTile: {
    backgroundColor: colors.palette.grey152
  } as ViewStyle,

  QuizTile: {
    borderWidth: 0,
    paddingHorizontal: 25
  } as ViewStyle,

  CourseLessonCard: {
    backgroundColor: colors.palette.grey152
  } as ViewStyle,

  LessonCard: {
    paddingHorizontal: 25,
    borderBottomWidth: 0
  } as ViewStyle,

  ChapterHeader: {
    paddingHorizontal: 25,
    paddingVertical: 16
  } as ViewStyle,

  HeaderText: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '500',
    fontFamily: fonts.regular,
    opacity: 0.5,
    color: colors.palette.grey41
  } as TextStyle
})
