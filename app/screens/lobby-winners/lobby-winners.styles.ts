import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  FF: {
    flex: 1
  } as ViewStyle,

  HeadingText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    marginTop: 16,
    marginLeft: 21,
    lineHeight: 20,
    marginBottom: 10,
  } as TextStyle,

  Margin: {
    margin: 15,
  } as ViewStyle,

  InnerCardContainer: {
    // backgroundColor: 'red',
    // flexDirection: 'row',
    marginVertical: 6,
  } as ViewStyle,

  InnerCard: {
    width: 90,
    margin: 6,
    backgroundColor: colors.palette.greyF5
  } as ViewStyle,

  TourneyAmount: {
    marginLeft: 10,
    color: colors.palette.yellowFFC,
    fontSize: 18,
    lineHeight: 20,
    fontFamily: fonts.regular
  } as TextStyle,

  TourneyAmountContainer: {
    flexDirection: 'row',
    marginTop: 8,
    marginLeft: 10,
    alignItems: 'center'
  } as ViewStyle,

  TotalPrize: {
    height: 16,
    width: 16,
  } as ImageStyle,

  TourneyName: {
    flex: 1,
    paddingRight: 8,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  TourneyDate: {
    // flex:1,
    paddingLeft: 8,
    fontSize: 10,
    lineHeight: 15
  } as TextStyle,

  TourneyDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 13
  } as ViewStyle,

  BreakLine: {
    borderWidth: 1,
    borderColor: colors.palette.greyF2
  } as ViewStyle,

  Rank: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    marginTop: 4
  } as TextStyle,

  UserName: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.palette.grey68,
  } as TextStyle,

  Avatar: {
    height: 60,
    width: 60,
    borderRadius: 150 / 2,
    // overflow: 'hidden',
    // backgroundColor: colors.palette.grey99,
    margin: 10,
  } as ImageStyle,

  PH: {
    paddingHorizontal: 5
  } as ViewStyle,

  InnerCardBottom: {
    borderBottomEndRadius: 4,
    borderBottomStartRadius: 4,
    backgroundColor: colors.palette.blueB3,
    alignContent: 'center',
  } as ViewStyle,

  WinningAmount: {
    // borderRadius: 10,
    fontSize: 12,
    fontFamily: fonts.regular,
    paddingHorizontal: 0,
    paddingVertical: 4,
    textAlign: 'center',
  } as TextStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

})
