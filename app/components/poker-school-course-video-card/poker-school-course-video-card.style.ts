import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    height: 80
  } as ViewStyle,

  InnerContainer: {
    flex: 1,
    flexDirection: 'row',
  } as ViewStyle,

  ProgressContainer: {
    justifyContent: 'center',
    paddingRight: 16,
  } as ViewStyle,

  AnimatedProgress: {
    borderRadius: 24,
  } as ViewStyle,

  Tick: {
    position: 'absolute',
    top: 3,
    left: 3
  } as ViewStyle,

  CourseDetailContainer: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  CourseTitle: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '600',
    fontFamily: fonts.regular,
    color: colors.palette.grey41,
  } as TextStyle,

  CourseDetailInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  LessonNumberLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    fontFamily: fonts.regular,
    color: colors.palette.grey999,
    paddingLeft: 4
  } as TextStyle,

  LessonTimeSeparationDot: {
    lineHeight: 10,
    paddingHorizontal: 4,
    color: colors.palette.grey999,
  } as TextStyle,

  VideoDurationLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    fontFamily: fonts.regular,
    color: colors.palette.grey999,
  } as TextStyle,
})
