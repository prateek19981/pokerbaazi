import { colors, fonts, pokerTableLightColors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  TopInnerContainer: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16
  } as ViewStyle,

  BottomInnerContainer: {
    paddingHorizontal: 12,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  } as ViewStyle,

  TitleContainer: {
    height: 40,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  Title: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.grey845
  } as TextStyle,

  ArrowContainer: {
    height: 16,
    width: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.transparent,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  InnerContainer: {
    marginTop: 7,
    borderRadius: 12,
    marginBottom: 12,
    borderColor: colors.palette.grayF6,
    borderWidth: 1,
    backgroundColor: colors.palette.grayF6
  } as ViewStyle,

  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    width: '100%'
  } as ViewStyle,

  StakesText: {
    fontSize: 11,
    fontFamily: fonts.semibold,
    color: colors.palette.grey845,
    marginLeft: 4,
    flex: 1,
    textTransform: 'uppercase'
  } as TextStyle,

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  EndsInContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.red4C33,
    padding: 4,
    borderRadius: 4
  } as ViewStyle,

  EndsInText: {
    fontSize: 9,
    fontFamily: fonts.medium,
    color: colors.palette.grey845,
    marginLeft: 5
  } as TextStyle,

  EndInTimeText: {
    fontSize: 9,
    fontFamily: fonts.bold,
    color: colors.palette.red4C
  } as TextStyle,

  MiddleContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 12
  } as ViewStyle,

  PrizeContainer1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 16
  } as ViewStyle,

  IconContainer: {
    width: 32,
    padding: 6,
    marginRight: 8,
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: colors.palette.grey744
  } as ViewStyle,

  Icon: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  PrizeText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    color: colors.palette.greyBA1
  } as TextStyle,

  PrizeValue: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  } as TextStyle,

  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2
  } as ViewStyle,

  PaidContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  RankContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 0
  } as ViewStyle,

  RankTextContainer: {
    width: 30,
    alignItems: 'center'
  } as ViewStyle,

  UsernameContainer: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  CoinContainer: {
    width: 70,
    alignItems: 'center'
  } as ViewStyle,

  RankText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey845,
    flex: 1
  } as TextStyle,

  NoRankText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey845,
    textAlign: 'center'
  } as ViewStyle,

  WinText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.green2CB
  } as TextStyle

})
