import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const BANNER_HEIGHT = 320
export const styles = StyleSheet.create({
  TimeLineItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  TimelineDotContainer: {
    justifyContent: 'center'
  } as ViewStyle,

  TimelineDot: {
    height: 6,
    width: 6,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blueDE,
    borderWidth: 1,
    borderRadius: 50
  } as ViewStyle,

  TimelineProgressLine: {
    width: 1,
    backgroundColor: colors.palette.blueDE,
    position: 'absolute',
    height: 165,
    top: 5
  } as ViewStyle,

  TimelineProgressLineInvisible: {
    width: 1,
    backgroundColor: colors.palette.blueEFF6,
    position: 'absolute',
    height: 165,
    top: 6
  } as ViewStyle,

  ContentContainer: {
    flexBasis: '70%',
    alignSelf: 'flex-end',
    borderColor: colors.palette.transparent,
    borderWidth: 1
  } as ViewStyle,

  ContentWrapper: {
    flexDirection: 'row'
  } as ViewStyle,

  BadgeWrap: {
    paddingBottom: 14
  } as ViewStyle,

  ContentLeft: {
    paddingLeft: 13,
    paddingBottom: 12,
    marginTop: -5
  } as ViewStyle,

  ContentRight: {
    alignSelf: 'flex-end'
  } as ViewStyle,

  TimeLineWrapper: {
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 28
  } as TextStyle,

  Title2: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 28
  } as TextStyle,

  TitleGradient: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 28
  } as TextStyle,

  SubTitle: {
    paddingTop: 4,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: colors.palette.gray3A
  } as TextStyle,

  TimeLineImage: {
    width: 81,
    height: 115
  } as ImageStyle,

  CtaButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    height: 27,
    width: 81,
    marginTop: 8,
    borderRadius: 8
  } as ViewStyle,

  CtaText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10
  } as TextStyle,

  Separator: {
    height: 1,
    backgroundColor: colors.palette.grayEF,
    marginLeft: 20
  } as ViewStyle,

  SeparatorMargin: {
    marginBottom: 20
  } as ViewStyle
})
