import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  Container: {
    flex: 1,
    margin: 0,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  ModalContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
    height: Device.isAndroid ? (50 + Device.insetTop) : 60,
  } as ViewStyle,

  LeaderboardValues: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 25,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  LeaderboardDescription: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: isDark ? colors.palette.greyE6 : colors.palette.grey5D,
  } as TextStyle,

  LeaderboardValuesContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  } as ViewStyle,

  BB17: {
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE6,
  } as ViewStyle,

  UserHistoryInfo: {
    marginLeft: 5,
    textAlign: 'left',
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  UserHistoryView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  } as ViewStyle,

  InnerHeadingView: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  LeaderboardName: {
    fontSize: 14,
    textAlign: 'left',
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  UserRank: {
    fontSize: 16,
    textAlign: 'right',
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.green5A,
  } as TextStyle,

  FF: {
    fontFamily: fonts.regular
  } as TextStyle,

  UserGameCareerContainer: {
    paddingHorizontal: 4,
    paddingVertical: 3,
    marginTop: 15,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  InfoDataRowWrapper: {
    height: 110,
    flexDirection: 'row'
  } as ViewStyle,

  DataItemContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftBorder: {
    borderLeftColor: isDark ? colors.palette.grey1D : colors.palette.greyEDE,
    borderLeftWidth: 1
  } as ViewStyle,

  TopBorder: {
    borderTopColor: isDark ? colors.palette.grey1D : colors.palette.greyEDE,
    borderTopWidth: 1
  } as ViewStyle,

  CareerMainView: {
    flex: 1,
    flexDirection: 'row',
  } as ViewStyle,

  CareerOuterViewOne: {
    flex: 1,
    flexDirection: 'column',
    borderRightWidth: 1,
    borderColor: colors.palette.greyE6
  } as ViewStyle,

  CareerOuterViewTwo: {
    flex: 1,
    flexDirection: 'column'
  } as ViewStyle,

  TotalWinning: {
    height: 30,
    width: 30
  } as ImageStyle,

  UserInfoMainView: {
    flexDirection: 'row',
    height: 85,
    alignItems: 'center',
    marginVertical: 20,
    padding: 20,
  } as ViewStyle,

  UserInfoCard: {
    marginTop: 20,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  MainContainer: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  UserOtherInfoMain: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  } as ViewStyle,

  BreakLine: {
    borderWidth: 0.5,
    borderColor: colors.palette.greyE6
  } as ViewStyle,

  UserName: {
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'left',
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  UserPhone: {
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'left',
    lineHeight: 17,
    color: isDark ? colors.palette.greyE6 : colors.palette.grey64,
  } as TextStyle,

  Avatar: {
    height: 80,
    width: 80,
    borderRadius: 150 / 2,
    marginRight: 20,
  } as ImageStyle,

  RecentActivityContainer: {
    marginTop: 35,
    paddingVertical: 10,
  } as ViewStyle,

  MB15: {
    marginBottom: 15
  },

  RecentActivityCardContainer: {
    marginVertical: 7,
    // shadowColor: colors.shadowColor,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  RecentActivityCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 7,
    borderTopStartRadius: 6,
    borderTopEndRadius: 6,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  RecentActivityCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: isDark ? colors.palette.grey1D : colors.palette.grey3E3,
    padding: 7,
    borderBottomStartRadius: 6,
    borderBottomEndRadius: 6,
  } as ViewStyle,

  RecentActivityInnerView: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  RecentActivityText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 12,
    lineHeight: 17
  } as TextStyle,

  TorneyImageContainer: {
    marginRight: 10,
    marginLeft: 3,
  } as ViewStyle,

  TorneyImage: {
    height: 20,
    width: 20,
  } as ImageStyle,

  PrizeImageContainer: {
    marginRight: 3,
    marginLeft: 12,
  } as ViewStyle,

  PrizeImage: {
    height: 16,
    width: 16,
  } as ImageStyle,

  RankText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  ScrollStyle: {
    marginTop: 30
  } as ViewStyle,

  NoActivity: {
    justifyContent: 'center',
    alignItems: 'center',
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  CenteredRow: {
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  InfoIcon: {
    marginLeft: 6,
  } as ViewStyle,

  Row: {
    flexDirection: 'row'
  }

})
