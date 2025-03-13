import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const WIDTH_SCALE = Device.windowWidth / 360
export const styles = StyleSheet.create({
  BottomSheetHandleStyle: {
    backgroundColor: colors.palette.black0E1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  } as ViewStyle,

  BottomSheetHandleIndicatorStyle: {
    backgroundColor: colors.palette.black0E1
  } as ViewStyle,

  ScrollContainer: {
    backgroundColor: colors.palette.black0E1,
  },

  Header: {
    height: 76,
    paddingHorizontal: 16,
    paddingBottom: 16
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  RoundDateNoDetails: {
    color: colors.palette.greyBDB,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  RoundDateDateDetails: {
    marginLeft: 4,
    color: colors.palette.greyBDB,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  RoundTitle: {
    color: colors.palette.greyF2,
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24
  } as TextStyle,

  RoundDetailsContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  SubHeaderContainer: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.palette.lightBlue200,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 24,
    justifyContent: 'center'
  } as ViewStyle,

  SubHeader: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  TableDetailsContainer: {
  } as ViewStyle,

  TableDetailsContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  TableHeading: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  EventCompleteIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  TableHeadingValueContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TableHeadingValue: {
    marginLeft: 2,
    textTransform: 'uppercase',
    color: colors.palette.blue4A,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  TableDetailsValueTopContainer: {
    borderRadius: 16,
    marginTop: 12,
    backgroundColor: colors.palette.white008,
    overflow: 'hidden'
  } as ViewStyle,

  CurrentStackContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 36
  } as ViewStyle,

  CurrentStack: {
    marginLeft: 4,
    color: colors.palette.grayBE,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  CurrentStackValue: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  TableDetailsValueContainer: {
    overflow: 'hidden',
    borderRadius: 16,
    backgroundColor: colors.palette.lightBlue200,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  TableDetailsValueRow1: {
    justifyContent: 'space-between'
  } as ViewStyle,

  TableDetailsValueColumn1: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TableDetailsValueRow2Column1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 19
  } as ViewStyle,

  CurrentStackIcon: {
    width: 13,
    height: 13
  } as ImageStyle,

  StartingStackIcon: {
    width: 19,
    height: 19
  } as ImageStyle,

  PlayersCount: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  PlayersHeading: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  TableDetailsValueColumn2: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TableDetailsValueRow2Column2: {
    marginTop: 19,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TableDetailsValueColumn2IconContainer: {
    height: 32,
    width: 32,
    borderRadius: 16,
    backgroundColor: colors.palette.blueE2C,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NPSBlindsUpIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  NPSStartClock: {
    width: 20,
    height: 20
  } as ImageStyle,

  PlayersIcon: {
    width: 15,
    height: 19
  } as ImageStyle,

  TableDetailsValueColumn2Value: {
    marginLeft: 8
  } as ViewStyle,

  StartTimeValue: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  StartTime: {
    color: colors.palette.greyBDB,
    fontSize: 12
  } as TextStyle,

  PointsCalculationTopContainer: {
    backgroundColor: colors.palette.white008,
    borderRadius: 16,
    marginTop: 24
  } as ViewStyle,

  PointsCalculationContainer: {
    height: 244,
    borderRadius: 16,
    backgroundColor: colors.palette.lightBlue200,
    paddingHorizontal: 16,
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  PointsCalculationInnerContainer: {
    flex: 1
  } as ViewStyle,

  PointCalculationTitleContainer: {
    flex: 1
  } as ViewStyle,

  PointCalculationTitle1: {
    color: colors.palette.greyE9E,
    fontFamily: fonts.semibold,
    fontSize: 24,
    lineHeight: 32
  } as TextStyle,

  PointCalculationTitle2: {
    color: colors.palette.greyE9E,
    fontFamily: fonts.semibold,
    fontSize: 24,
    lineHeight: 32
  } as TextStyle,

  PointCalculationTitle3: {
    color: colors.palette.greyE9E,
    fontFamily: fonts.semibold,
    fontSize: 24,
    lineHeight: 32
  } as TextStyle,

  PointCalculationBGImageContainer: {
    height: 120
  } as ViewStyle,

  PointCalculationBGImage: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  PointsCalculationRankingTable: {
    flex: 1,
    height: 212,
    backgroundColor: colors.palette.white008,
    borderRadius: 12
  } as ViewStyle,

  RankTableHeader: {
    height: 20,
    paddingHorizontal: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  RankHeading: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  PointsHeading: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  FlatListStyle: {
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  ContentContainer: {
    overflow: 'hidden',
    borderRadius: 12
  } as ViewStyle,

  ButtonContainerStyle: {
    maxWidth: WIDTH - 36,
    height: 40,
    position: 'absolute',
    bottom: Device.OS === 'android' ? 96 * WIDTH_SCALE : 110 * WIDTH_SCALE,
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderRadius: 64,
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.grey373,
    zIndex: 2,
    paddingHorizontal: 16
  } as ViewStyle,

  ButtonStyle: {
    borderRadius: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  RankValue: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as TextStyle,

  PointValue: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    textAlign: 'left'
  } as TextStyle,

  EliminationContainer: {
    height: 36,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  EliminationInfoIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  EliminationInfoContainer: {
    flexDirection: 'row',
    marginLeft: 4
  } as ViewStyle,

  EliminationInfo1: {
    color: colors.palette.greyA6A,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 20
  } as TextStyle,

  EliminationInfo2: {
    color: colors.palette.greyA6A,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 20
  } as TextStyle,

  AdditionalStacksContainer: {
    height: 190,
    borderRadius: 16,
    backgroundColor: colors.palette.white008,
    overflow: 'hidden',
    marginTop: 24
  } as ViewStyle,

  AdditionalStacksInnerContainer: {
    height: 158,
    borderRadius: 16,
    backgroundColor: colors.palette.lightBlue200
  } as ViewStyle,

  AdditionalStacksHeaderContainer: {
    marginTop: 16,
    alignItems: 'center'
  } as ViewStyle,

  AdditionalStacksHeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AdditionalStacksHeadingArrowLeft: {
    width: 27,
    height: 1,
    marginRight: 4,
    opacity: 0.4
  } as ImageStyle,

  AdditionalStacksHeadingStarLeft: {
    width: 10,
    height: 10,
    marginRight: 7,
    opacity: 0.4
  } as ImageStyle,

  AdditionalStacksHeadingStarRight: {
    width: 10,
    height: 10,
    marginLeft: 7,
    opacity: 0.4
  } as ImageStyle,

  AdditionalStacksHeadingArrowRight: {
    width: 27,
    height: 1,
    marginLeft: 4,
    opacity: 0.4
  } as ImageStyle,

  AdditionalStacksHeader: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24,
    color: colors.palette.greyE9E
  } as TextStyle,

  AdditionalStacksSubHeader: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.greyA6A
  } as TextStyle,

  AdditionalStacksBadgesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 18
  } as ViewStyle,

  AdditionalStacksBadgeContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.blueE2C,
    width: 91,
    height: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8
  } as ViewStyle,

  BadgeIcon: {
    width: 34,
    height: 28,
    marginBottom: 6
  } as ImageStyle,

  AdditionalStacksBadgeContentContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AdditionalStacksBadgeContent: {
    flexDirection: 'row',
    marginLeft: 4
  } as ViewStyle,

  AdditionalStacksBadgeContent1: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 24
  } as TextStyle,

  AdditionalStacksBadgeContent2: {
    fontFamily: fonts.bold,
    marginTop: 2,
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 24
  } as TextStyle,

  AdditionalStacksNote: {
    height: 32,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: colors.palette.greyA6A,
    textAlign: 'center',
    textAlignVertical: 'center'
  } as TextStyle,

  WinnerRewardsContainer: {
    marginTop: 24,
    width: WIDTH - 32,
    height: 84
  } as ViewStyle,

  WinnerRewardsImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  MoreButtonStyle: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginRight: 2
  },

  ButtonBorder: {
    width: 1,
    borderWidth: 0.5,
    marginVertical: 8,
    borderColor: colors.palette.yellowFFD59,
    opacity: 0.1,
    marginHorizontal: 16
  },

  RankRowsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.black1A1,
    height: 32,
    paddingHorizontal: 8
  } as ViewStyle,

  RankCell: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12
  } as ViewStyle,

  RankDividerContainer: {
    backgroundColor: colors.palette.black1A1
  } as ViewStyle,

  RankDivider: {
    height: 0.5,
    backgroundColor: colors.palette.white008,
    marginHorizontal: 8
  } as ViewStyle,

  IconImage: { width: 24 * WIDTH_SCALE, height: 24 * WIDTH_SCALE } as ImageStyle,

  FlatlistContainer: { marginBottom: 126 } as ViewStyle
})
