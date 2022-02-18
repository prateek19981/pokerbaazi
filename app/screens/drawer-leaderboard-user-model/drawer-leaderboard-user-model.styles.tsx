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
    backgroundColor: colors.screenBackgroundColorLow,
    zIndex: 3,
  } as ViewStyle,

  Row: {
    flexDirection: 'row'
  },

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  ModalContainer: {
    flex: 1,
    // height: '100%',
    backgroundColor: colors.screenBackgroundColorLow,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    // height: 60,
    // borderTopLeftRadius: 10,
    // borderTopRightRadius: 10,
    paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
    height: Device.isAndroid ? (50 + Device.insetTop) : 60,
  } as ViewStyle,

  LeaderboardValues: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 25,
  } as TextStyle,

  LeaderboardDescription: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.grey5D,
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
    flexDirection: 'row'
  } as ViewStyle,

  InnerHeadingView: {
    flexDirection: 'row',
    marginTop: 30,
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
    flex: 1,
    marginTop: 10
    // marginBottom: 135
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
    flex: 1,
    flexDirection: 'row',
    height: 85,
    alignItems: 'center',
    marginVertical: 20,
    padding: 20,
  } as ViewStyle,

  UserInfoCard: {
    minHeight: 180,
    marginTop: 20
  } as ViewStyle,

  MainContainer: {
    flex: 1,
    paddingHorizontal: 20
  } as ViewStyle,

  UserOtherInfoMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  } as ViewStyle,

  BreakLine: {
    borderWidth: 0.5,
    borderColor: isDark ? colors.palette.grey71 : colors.palette.greyE6
  } as ViewStyle,

  UserName: {
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'left',
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  UserPhone: {
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'left',
    lineHeight: 17,
    color: isDark ? colors.palette.greyB3 : colors.palette.grey64,
  } as TextStyle,

  Avatar: {
    height: 80,
    width: 80,
    borderRadius: 150 / 2,
    marginRight: 20,
  } as ImageStyle,

  Flx: {
    flex: 1
  },

  InfoDataContainer: {
    paddingHorizontal: 4,
    paddingVertical: 3,
    marginTop: 15,
    marginBottom: 20,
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

  StatusIcon: {
    height: 30,
    width: 30,
  } as ImageStyle,

  InfoValueText: {
    fontSize: 16,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginTop: 4
  } as TextStyle,

  LeftBorder: {
    borderLeftColor: isDark ? colors.palette.grey71 : colors.palette.greyEDE,
    borderLeftWidth: 1
  } as ViewStyle,

  InfoTitleText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.grey71 : colors.palette.black2EE6
  } as ViewStyle,

  TopBorder: {
    borderTopColor: isDark ? colors.palette.grey71 : colors.palette.greyEDE,
    borderTopWidth: 1
  } as ViewStyle,
})
