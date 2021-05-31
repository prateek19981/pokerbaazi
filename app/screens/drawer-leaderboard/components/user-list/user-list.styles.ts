import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FlatListContentContainer: {
    flexGrow: 1,
    marginBottom: 10,
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  LinearGradientContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  } as ViewStyle,

  LinearGradientContentContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  FistItemRowContent: {
    flex: 0.4,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'center',
    marginRight: 30,
    // marginLeft: 30,
    marginLeft: 10,
    justifyContent: 'center',
  } as ViewStyle,

  ThirdItemRowContent: {
    flex: 0.5,
    marginRight: 30,
    // marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  FourthItemRowContent: {
    minWidth: '20%',
    alignItems: 'center',
    paddingEnd: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    overflow: 'hidden',
  },

  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.palette.black00,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimary: {
    fontSize: 14,
    color: colors.palette.black00,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryLevel: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  CardContainer: {
    flex: 1,
    height: 56,
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginBottom: 12,
    marginHorizontal: 20,
  } as ViewStyle,

  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  // from leaderboard
  HeaderContentContainer: {
    borderBottomWidth: 10,
    borderColor: colors.palette.greyF2,
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    paddingVertical: 10,
    justifyContent: 'space-around',
  } as ViewStyle,

  RankContainer: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  PlayerHeader: {
    alignItems: 'flex-start',
    marginLeft: 15,
  } as ViewStyle,

  TextCaption: {
    marginRight: 10,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  Points: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 23,
  } as TextStyle,

  PointsText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 15,
  } as TextStyle,

  PrizeText: {
    position: 'absolute',
    alignSelf: 'center',
    top: 60,
    color: colors.palette.white,
    fontSize: 14,
    textAlign: 'right',
    lineHeight: 20,
  } as TextStyle,

  TopWinnerView: {
    flexDirection: 'row',
    paddingBottom: 20,
    marginHorizontal: 5,
  } as ViewStyle,

  WinnerName: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  TopWinnerPoints: {
    position: 'absolute',
    top: 110,
    alignSelf: 'center',
    alignItems: 'center',
  } as ViewStyle,

  BadgeView: {
    marginTop: 6,
  } as ViewStyle,

  Badge: {
    alignSelf: 'center',
  } as ViewStyle,

  BadgeInnerView: {
    flex: 1,
    top: 40,
  } as ViewStyle,

  BadgeTopWinner: {
    flex: 1,
    alignSelf: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  WinnerTopContainer: {
    marginTop: 9,
    justifyContent: 'center',
    marginBottom: 52,
  } as ViewStyle,

  MR10: {
    marginRight: 10,
  },

  ML20: {
    marginLeft: -20,
  },

  ErrorMessageImageSize: {
    height: 72,
    width: 72
  } as ViewStyle,

  PodiumBackground: {
    justifyContent: 'center',
    paddingBottom: 34,
    marginBottom: 10,
  } as ViewStyle,

  PodiumContainer: {
    marginTop: 10,
    flexDirection: 'row',
    paddingBottom: 20,
    marginHorizontal: 5,
  } as ViewStyle,

  PodiumPoint: {
    textAlign: 'right',
    alignSelf: 'center',
    color: colors.palette.black,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
  } as TextStyle,

  PodiumMedal: {
    height: 127,
    width: 77,
    alignSelf: 'center',
    marginBottom: 3
  } as TextStyle,

  PodiumPrize: {
    alignSelf: 'center',
    fontFamily: fonts.bold,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  } as TextStyle
})
