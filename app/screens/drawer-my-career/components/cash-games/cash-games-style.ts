import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Wrapper: {
    paddingHorizontal: 15
  } as ViewStyle,

  CircularProgressContainer: {
    paddingTop: 12,
    paddingBottom: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  } as ViewStyle,

  CircleProgressInfoContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 10
  } as ViewStyle,

  CircleProgressUpperText: {
    fontSize: 20,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.blue67
  } as TextStyle,

  CenteredRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 0
  } as ViewStyle,

  CircleProgressUpperTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey777,
  } as TextStyle,

  CircleProgressLowerText: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.red06
  } as TextStyle,

  CircleProgressLowerTitle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey777,
    marginRight: 4,
    // borderWidth: 1
  } as TextStyle,

  StealProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  ProgressText: {
    fontSize: 18,
    lineHeight: 36,
    fontFamily: fonts.bold,
    color: colors.palette.black00
  } as ViewStyle,

  StealText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.grayCB,
    marginRight: 4
  } as ViewStyle,

  SpaceBetweenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  MultiHorizontalProgressLeftTitle: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.orange1B,
    marginRight: 4
  } as TextStyle,

  MultiHorizontalProgressLeftValueText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.orange1B,
    marginRight: 6
  } as TextStyle,

  MultiHorizontalProgressRightTitle: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    marginLeft: 4
  } as TextStyle,

  MultiHorizontalProgressRightValueText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    marginLeft: 6
  } as TextStyle,

  HorizontalProgressContainer: {
    marginTop: 15,
    paddingHorizontal: 8,
    paddingVertical: 12
  } as ViewStyle,

  MultiHorizontalProgressContainer: {
    height: 7,
    borderRadius: 8
  } as ViewStyle,

  RaiseProgressWrapper: {
    flexDirection: 'row',
    marginTop: 15
  } as ViewStyle,

  HorizontalProgress: {
    flex: 1,
    height: 6,
    marginLeft: 6,
    borderRadius: 8
  } as ViewStyle,

  RowProgressContainer: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    flex: 1
  } as ViewStyle,

  MarginBetweenRow: {
    width: 4
  } as ViewStyle,

  InfoContainer: {
    paddingVertical: 22,
    paddingHorizontal: 2,
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  Center: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 4
  } as ViewStyle,

  LeftBorder: {
    borderLeftColor: colors.palette.greyEDE,
    borderLeftWidth: 1
  } as ViewStyle,

  InfoPercentageText: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,

  InfoText: {
    fontSize: 11,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    marginRight: 4
  } as TextStyle,
})
