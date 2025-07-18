import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Avatar: {
    width: 56,
    height: 56,
    marginRight: 12
  },
  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  FlexContainer: {
    flex: 1
  },
  PlayerOfYearView: {
    paddingBottom: 12
  },
  PlayerOfYearText: {
    color: colors.palette.grey845,
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  PlayerOfYearIcon: {
    height: 24,
    width: 24,
    paddingLeft: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
    backgroundColor: colors.palette.grey08
  },
  LineImageStyle: {
    width: Device.screenWidth - 32,
    marginLeft: -16,
    height: 1,
    marginBottom: 16
  },
  MainContainer: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    elevation: 10,
    shadowColor: colors.palette.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  JustifyInBetween: {
    justifyContent: 'space-between'
  },
  UserNameText: {
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.semibold
  },
  StateText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  },
  RankIcon: {
    width: 34,
    height: 28,
    position: 'relative',
    top: -8,
    overflow: 'visible'
  },
  RankBackground: {
    padding: 4,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    overflow: 'visible',
    justifyContent: 'center',
    alignItems: 'center'
  },
  RankChangeText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.bold
  },
  RankChangeSubText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  },
  Container: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.blueF4,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E
  } as ViewStyle,

  TopSubContainer: {
    padding: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  MsgContainer: {
    borderRadius: 8,
    flexDirection: 'row',
    padding: 8,
    marginTop: 16,
    justifyContent: 'space-between',
    overflow: 'hidden',
    backgroundColor: colors.palette.grayF6
  },
  TopText: {
    fontSize: 12,
    color: colors.palette.grey845,
    fontFamily: fonts.semibold
  },
  BottomText: {
    marginTop: 4,
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  },
  PrizeAmount: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black00,
    fontFamily: fonts.bold
  },
  PrizeText: {
    color: colors.palette.grey909,
    fontSize: 10,
    lineHeight: 16,
    fontFamily: fonts.medium
  },
  Sparkle: {
    width: 4,
    height: 4,
    marginHorizontal: 4
  },
  BottomContainer: {
    flexDirection: 'row',
    padding: 16,
    justifyContent: 'space-between'
  },
  PointsText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,
  PointsValue: {
    color: colors.palette.grey845,
    fontSize: 14,
    fontFamily: fonts.bold
  },
  RankValue: {
    textAlign: 'center',
    color: colors.palette.grey845,
    fontSize: 20,
    fontFamily: fonts.semibold
  },
  MoneyIcon: {
    width: 13,
    height: 13,
    marginRight: 2
  },
  RankSubContainer: {
    paddingHorizontal: 21,
    justifyContent: 'center'
  },
  Bold: {
    fontFamily: fonts.bold
  },
  PrizeContainer: {
    flex: 1,
    justifyContent: 'center'
  }
}))
