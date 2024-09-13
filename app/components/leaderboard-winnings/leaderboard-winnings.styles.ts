import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    overflow: 'hidden',
    marginLeft: 8
  } as ViewStyle,

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  Title: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.white
  } as TextStyle,

  ArrowContainer: {
    height: 16,
    width: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.black252,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  InnerContainer: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.palette.blue02F,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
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
    fontFamily: fonts.medium,
    color: colors.palette.white,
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
    color: colors.palette.white,
    marginLeft: 5
  } as TextStyle,

  EndInTimeText: {
    fontSize: 9,
    fontFamily: fonts.bold,
    color: colors.palette.red4C
  } as TextStyle,

  MiddleContainer: {
    backgroundColor: colors.palette.black252,
    borderRadius: 12
  } as ViewStyle,

  PrizeContainer1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 19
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
    color: colors.palette.yellow366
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
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.palette.blueAEFF,
    backgroundColor: colors.palette.blue322,
    paddingHorizontal: 8,
    paddingVertical: 16,
    marginTop: -8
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
    fontWeight: '400',
    color: colors.palette.greyF2,
    flex: 1
  } as TextStyle,

  WinText: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.palette.green2CB
  } as TextStyle

})
