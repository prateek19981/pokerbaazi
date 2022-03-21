import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  AbsoluteCenter: {
    top: Device.screenHeight / 6
  } as ViewStyle,

  Wrapper: {
    padding: 15
  } as ViewStyle,

  CircularProgressContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    // height: 174,
    width: (Device.screenWidth - 48) / 2,
    borderRadius: 16,
    paddingVertical: 10,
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
    color: colors.palette.grey777,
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
    borderRadius: 100,
  } as ViewStyle,

  RowProgressContainer: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 16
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

  FilterButton: {
    borderRadius: 4
  } as ViewStyle,
  MeterContainer: { flexDirection: 'row', justifyContent: 'space-between' } as ViewStyle,
  HorizontalProgressContentContainer: { width: 130 },
  ProgressContainer: { marginLeft: 6 },

  CircleProgressLabelContainer: {
    flex: 1,
    flexDirection: 'row',
    marginTop: -40,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'center',
    width: 140,
  } as ViewStyle,
})
