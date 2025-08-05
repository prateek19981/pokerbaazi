import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts, palette } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  SeparatorComponent: {
    height: 10
  } as ViewStyle,

  CashEmptyComponent: {
    justifyContent: 'flex-start'
  } as ViewStyle,

  UserContainer: {
    flex: 1,
    borderRadius: 6
  } as ViewStyle,

  TournamentEmptyComponent: {
    paddingVertical: 40
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 13,
    marginRight: 1,
    color: colors.text,
    fontFamily: fonts.medium
  } as TextStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'flex-start',
    marginRight: 30,
    marginLeft: 16,
    justifyContent: 'center'
  } as ViewStyle,

  RankIconStyle: {
    position: 'absolute',
    top: 0,
    left: 6,
    width: 34,
    height: 28
  } as ImageStyle,

  ThirdItemRowContent: {
    flexDirection: 'row',
    width: '20%',
    marginRight: 30,
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  FourthItemRowContent: {
    minWidth: '16%',
    alignItems: 'center',
    paddingEnd: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  RankBox: {
    marginLeft: 16,
    marginRight: 4,
    alignItems: 'center'
  } as ViewStyle,

  UpDownIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  TextPrimary: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as TextStyle,

  StatePrimary: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 14,
    color: colors.palette.grey909,
    textAlign: 'left'
  } as TextStyle,

  TextPrimaryLevel: {
    fontSize: 14,
    color: colors.text,
    fontFamily: fonts.medium
  } as TextStyle,

  CardContainer: {
    position: 'relative',
    height: Device.screenWidth * 0.14634146341463414,
    marginHorizontal: 16
  } as ViewStyle,

  UserInnerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PrizeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PrizeCardContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  PrizeRankText: {
    marginLeft: 8
  } as TextStyle,

  LeaderboardBadgeIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain'
  } as ImageStyle,

  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5
  } as ViewStyle,

  PrizeStructureView: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 0.5,
    borderColor: isDark ? colors.palette.black27 : colors.palette.grey,
    paddingVertical: 14
  } as ViewStyle,

  PrizeStructureText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  // from leaderboard
  HeaderContentContainer: {
    marginBottom: 4,
    borderColor: colors.screenBackgroundColorLow,
    backgroundColor: colors.palette.blue653,
    flexDirection: 'row',
    paddingVertical: 8
  } as ViewStyle,

  PrizeListHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 38,
    paddingVertical: 5
  } as ViewStyle,

  PrizeListTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey9A
  } as ViewStyle,

  RankContainer: {
    flex: 1,
    marginLeft: 24,
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  PlayerHeader: {
    alignItems: 'flex-start',
    marginLeft: 15
  } as ViewStyle,

  TextCaption: {
    marginRight: 10,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular
  } as TextStyle,

  LicTextCaption: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
    marginRight: 2
  } as TextStyle,

  Points: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 23
  } as TextStyle,

  PointsText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 15
  } as TextStyle,

  PrizeText: {
    position: 'absolute',
    alignSelf: 'center',
    top: 60,
    color: colors.palette.white,
    fontSize: 14,
    textAlign: 'right',
    lineHeight: 20
  } as TextStyle,

  TopWinnerView: {
    flexDirection: 'row',
    paddingBottom: 20,
    marginHorizontal: 5
  } as ViewStyle,

  LicTopWinnerView: {
    flexDirection: 'row',
    paddingBottom: 20,
    marginHorizontal: 5,
    justifyContent: 'space-around'
  } as ViewStyle,

  WinnerName: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    paddingVertical: 2,
    paddingHorizontal: 10,
    backgroundColor: isDark ? colors.palette.black41 : colors.palette.transparent
  } as TextStyle,

  TopWinnerPoints: {
    position: 'absolute',
    top: 110,
    alignSelf: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BadgeView: {
    marginTop: 6
  } as ViewStyle,

  LicBadgeView: {
    marginTop: 6,
    alignItems: 'center'
  } as ViewStyle,

  Badge: {
    alignSelf: 'center'
  } as ViewStyle,

  BadgeInnerView: {
    flex: 1,
    top: 40
  } as ViewStyle,

  BadgeTopWinner: {
    flex: 1,
    alignSelf: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  WinnerTopContainer: {
    marginTop: 9,
    justifyContent: 'center',
    marginBottom: 52
  } as ViewStyle,

  MR10: {
    marginRight: 10
  } as ViewStyle,

  ML20: {
    marginLeft: -20
  } as ViewStyle,

  ErrorMessageImageSize: {
    height: 72,
    width: 72
  } as ImageStyle,

  ErrorDetailText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.text
  } as TextStyle,

  ErrorButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green04,
    borderRadius: 4
  } as TextStyle,
  ErrorInfoText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.text
  } as TextStyle,

  CoinsContainer: {
    marginRight: 24,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Flex: { flex: 1 } as ViewStyle,
  ErrorContainer: {
    paddingTop: 20
  } as ViewStyle,
  ListContainer: {
    backgroundColor: 'red'
  } as ViewStyle,

  BgBlue2A: {
    backgroundColor: palette.blueB2A
  } as ViewStyle,
  BgBlack: {
    backgroundColor: palette.black00
  } as ViewStyle,

  DummyRankView: {
    width: 16
  } as ViewStyle
}))
