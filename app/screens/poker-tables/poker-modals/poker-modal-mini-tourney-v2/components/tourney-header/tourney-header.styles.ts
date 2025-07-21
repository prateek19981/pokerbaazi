import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, pokerTableColors } from '@theme'
import { Device } from '@utils'

const BLINDS_UP_CONTAINER_ASPECT_RATIO = 332 / 157
const BLINDS_UP_HEIGHT = 50
const BLINDS_UP_WIDTH = BLINDS_UP_HEIGHT * BLINDS_UP_CONTAINER_ASPECT_RATIO
const BlindsUpColorNGE = colors.palette.blue007

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: pokerTableColors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  TourneyNameHeader: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    paddingTop: Device.insetTop || 10,
    paddingBottom: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  TrophyImage: {
    width: 20,
    height: 20
  },

  FinalLevelImage: {
    width: 30,
    height: 40
  },

  ClockImage: {
    width: 10,
    height: 10,
    marginRight: 4,
    tintColor: colors.palette.white
  },

  TourneyNameText: {
    flex: 1,
    marginLeft: 6,
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as ViewStyle,

  OuterContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 12,
    marginHorizontal: 12
  } as ViewStyle,

  InnerContentContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderRadius: 12,
    paddingVertical: 8
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    marginVertical: 6
  } as ViewStyle,

  MultiDayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    height: 58
  } as ViewStyle,

  BreakContainer: {
    backgroundColor: colors.palette.red342,
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 16
  } as ViewStyle,

  BreakLottie: {
    width: 16,
    height: 16,
    marginRight: 8
  } as ViewStyle,

  BreakText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 10
  } as TextStyle,

  NextBreakText: {
    color: colors.palette.grayCC,
    fontFamily: fonts.medium,
    fontSize: 10
  } as TextStyle,

  BreakTextValue: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 10
  } as TextStyle,

  TourneyStatusContainer: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  TournamentStatusButton: {
    backgroundColor: colors.palette.green4E,
    height: 20,
    minWidth: 58,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TournamentStatusTitle: {
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle,

  LateRegEndsInContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.red342,
    height: 20,
    paddingHorizontal: 4,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LateRegEndsInText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle,

  LateRegEndsInValueText: {
    fontFamily: fonts.bold,
    color: colors.palette.red4C
  } as TextStyle,

  PrizeRowContainer: {
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  LevelRowContainer: {
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  ParticipantsRowContainer: {
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  StackRowContainer: {
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  InnerHeader: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.grey808
  } as TextStyle,

  Contents: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    marginTop: 4,
    textAlign: 'center'
  } as TextStyle,

  ContentsMyRank: {
    color: BlindsUpColorNGE
  } as TextStyle,

  Prize: {
    color: colors.palette.orange
  } as TextStyle,

  Stack: {

  } as ViewStyle,

  ContentsSubText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.grey808,
    marginTop: 4,
    textAlign: 'center'
  } as TextStyle,

  AmountBB: {
    fontSize: 10,
    color: colors.palette.yellow6D6
  } as TextStyle,

  BlindsUpContainer: {
    height: BLINDS_UP_HEIGHT,
    width: BLINDS_UP_WIDTH,
    alignItems: 'center',
    justifyContent: 'center'
  },

  BlindsUpTextNGE: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 22,
    color: BlindsUpColorNGE,
    fontFamily: fonts.semibold
  } as TextStyle,

  Separator: {
    height: 16
  } as ViewStyle,

  BubbleImage: {
    width: 16,
    height: 16,
    marginRight: 8
  } as ImageStyle,

  BubbleContainer: {
    backgroundColor: colors.palette.blue04,
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 16
  },

  FinalLevlText: {
    fontSize: 10,
    lineHeight: 14,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    paddingHorizontal: 30,
    marginLeft: -20,
    marginRight: 10
  } as TextStyle
})
