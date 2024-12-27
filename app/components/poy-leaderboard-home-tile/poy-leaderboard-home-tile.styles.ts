import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'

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
  PlayerOfYearView: {
    paddingBottom: 12,
  },
  PlayerOfYearText: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium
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
    color: colors.palette.greyD3D,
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
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.greyA6A
  },
  Container: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.black212
  },
  TopSubContainer: {
    padding: 16,
    borderRadius: 16,
    overflow: 'hidden'
  },
  MsgContainer: {
    borderRadius: 8,
    flexDirection: 'row',
    padding: 8,
    marginTop: 16,
    justifyContent: 'space-between',
    overflow: 'hidden'
  },
  TopText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium
  },
  BottomText: {
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.greyA6A
  },
  PrizeAmount: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.yellowF7,
    fontFamily: fonts.bold
  },
  PrizeText: {
    color: colors.palette.grayBE,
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
    color: colors.palette.greyD3D,
    fontSize: 14,
    lineHeight: 20
  },
  PointsValue: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium
  },
  RankValue: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 20,
    lineHeight: 24,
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
