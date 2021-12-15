import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    height: 80
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    paddingHorizontal: 25,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CourseDetailInnerContainer: {
    flex: 0.9
  } as ViewStyle,

  CourseTitle: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '600',
    fontFamily: fonts.regular,
    color: colors.palette.grey41,
  } as TextStyle,

  CourseQuestionCountLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    fontFamily: fonts.regular,
    color: colors.palette.grey999,
  } as TextStyle,

  CourseImageContainer: {
    height: 32,
    width: 32,
  } as ViewStyle,

  Image: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

})
