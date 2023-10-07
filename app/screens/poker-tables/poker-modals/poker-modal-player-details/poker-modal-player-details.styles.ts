import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../constants'

export const PROGRESS_WIDTH = POPUP_WIDTH - 165

export const NO_OF_EMOJIS_PER_ROW = 4
const EMOJI_CONTAINER_PADDING_HORIZONTAL = 8
const EMOJI_WIDTH_HEIGHT = (
  (
    POPUP_WIDTH - (EMOJI_CONTAINER_PADDING_HORIZONTAL * 2)
  ) / NO_OF_EMOJIS_PER_ROW
) - 10

export const styles = StyleSheet.create({
  EmojiContainer: {
    alignItems: 'center',
    width: '25%',
  },

  EmojiColumnContainer: {
    paddingHorizontal: EMOJI_CONTAINER_PADDING_HORIZONTAL,
  },

  EmptyEmojiContainer: {
    position: 'absolute',
    flex: 1,
    top: 44,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    padding: 10,
  } as ViewStyle,

  PlayerIconStyle: {
    position: 'absolute',
    zIndex: 3,
    width: 52,
    height: 52,
  },

  Container: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    backgroundColor: colors.palette.black18,
    borderWidth: 1,
    borderColor: colors.palette.black4E,
  } as ViewStyle,

  TabContainer: {
    height: 38,
    marginTop: 3,
    backgroundColor: colors.palette.black1C,
    flexDirection: 'row',
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  TabLabelContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4,
    backgroundColor: colors.palette.blueE7
  } as ViewStyle,

  StatisticContainer: {
    height: 186,
  } as ViewStyle,

  TournamentStatisticContainer: {
    height: 186,
  } as ViewStyle,

  TournamentTopScoresContainer: {
    height: 186,
  } as ViewStyle,

  TournamentRecentScoresContainer: {
    height: 186,
  } as ViewStyle,

  InfoDataRowWrapper: {
    height: 92,
    flexDirection: 'row'
  } as ViewStyle,

  DataItemContainer: {
    marginVertical: 28,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftBorder: {
    borderLeftColor: colors.palette.grey,
    borderLeftWidth: 0.5
  } as ViewStyle,

  TopBorder: {
    borderTopColor: colors.palette.grey,
    borderTopWidth: 0.5,
  } as ViewStyle,

  InfoValueText: {
    fontSize: 16,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    marginTop: 4
  } as TextStyle,

  InfoTitleText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.black2EE6
  } as ViewStyle,

  ShowDownProgressBackground: {
    width: PROGRESS_WIDTH,
    height: 8,
    backgroundColor: colors.palette.black,
    borderRadius: 100,
  } as ViewStyle,

  OverlappedShowdownProgress: {
    position: 'absolute',
    top: 1,
    height: 6,
    borderRadius: 100,
    width: 0,
  } as ViewStyle,

  WentToShowdownProgress: {
    backgroundColor: colors.palette.yellow42,
  } as ViewStyle,

  WonAtShowdownProgress: {
    backgroundColor: colors.palette.blueE3,
  } as ViewStyle,

  CenteredAligned: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NoStasticsText: {
    color: colors.palette.grey9A,
    lineHeight: 16,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  NotesHeader: {
    height: 30,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  NotesContainer: {
    height: Device.verticalScale(120),
  } as ViewStyle,

  SubUserDetailContainer: {
    marginLeft: 28,
    marginRight: 12,
    marginVertical: 12,
    flexDirection: 'row',
  } as ViewStyle,

  ImageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DeviceDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  } as ViewStyle,

  DeviceText: {
    color: colors.palette.white,
    lineHeight: 12,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  UserDetailView: {
    justifyContent: 'center',
    flex: 1,
    paddingLeft: 10,
  } as ViewStyle,

  UserNameLevelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline'
  } as ViewStyle,

  UserGroupText: {
    color: colors.palette.yellow60,
    lineHeight: 12,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginLeft: 5,
  } as TextStyle,

  UserDetailText: {
    color: colors.palette.white,
    paddingTop: 2,
    lineHeight: 17,
    fontSize: 13,
    fontFamily: fonts.medium,
  } as TextStyle,

  StakeText: {
    color: colors.palette.yellow08,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  StakeInBBText: {
    fontSize: 13,
    lineHeight: 17,
    color: colors.palette.blueE3,
    paddingBottom: Device.isAndroid ? 0 : 1,
  } as TextStyle,

  HorizontalLine: {
    borderColor: colors.palette.grey,
    borderBottomWidth: 0.5,
    height: 1,
    top: 61.5
  } as ViewStyle,

  SecondRowStatView: {
    height: 122,
    borderColor: colors.palette.grey,
    borderBottomWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexWrap: 'wrap',
    // backgroundColor: 'red',
  } as ViewStyle,

  SeparateStatView: {
    width: '20%',
    height: 61,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Separator: {
    backgroundColor: colors.palette.grey,
    height: 19,
    width: 0.5,
  } as ViewStyle,

  RowAlignedText: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  PercentageText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.white,
    lineHeight: 18,
    fontSize: 15,
    fontFamily: fonts.medium,
  } as TextStyle,

  CategoryText: {
    color: colors.palette.grey9A,
    lineHeight: 13,
    fontSize: 11,
    fontFamily: fonts.medium,
    marginRight: 2,
  } as TextStyle,

  ProgressBarContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
    height: 44,
    flexDirection: 'row',
  } as ViewStyle,

  OrangeProgressBarText: {
    color: colors.palette.yellow42,
    lineHeight: 13,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginRight: 3,
    marginLeft: 4,
  } as TextStyle,

  BlueProgressBarText: {
    color: colors.palette.blueE3,
    lineHeight: 13,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginLeft: 3,
    marginRight: 4,
  } as TextStyle,

  OrangePercentageText: {
    width: 50,
    textAlign: 'left',
    color: colors.palette.yellow42,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 5,
  } as TextStyle,

  BluePercentageText: {
    width: 50,
    textAlign: 'left',
    color: colors.palette.blueE3,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginRight: 3,
  } as TextStyle,

  ShowDownProgressContainer: {
    position: 'absolute',
    top: 0,
    left: 10,
    width: POPUP_WIDTH - 140,
    height: 40,
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  NotesInput: {
    backgroundColor: colors.palette.grey42,
    borderRadius: 4,
    margin: Device.horizontalScale(5),
  } as ViewStyle,

  NotesPlaceholder: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginHorizontal: Device.horizontalScale(10),
    marginVertical: Device.verticalScale(5),
    minHeight: Device.verticalScale(100)
  } as TextStyle,

  ColorContainer: {
    margin: 15,
    height: 32,
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  NoColorImage: {
    height: 32,
    width: 32,
  },

  StatsImage: {
    height: 24,
    width: 25,
    marginBottom: 4
  },

  ColorTag: {
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ColorTickImage: {
    opacity: 0,
    height: 32,
    width: 32,
  },

  StaticText: {
    color: colors.palette.grey9A,
    lineHeight: 14,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginLeft: 16,
    marginBottom: Device.horizontalScale(5),
  } as TextStyle,

  PlayerStatsContainer: {
    color: colors.palette.grey9A,
    display: 'none'
  } as ViewStyle,

  LottieContainer: {
    backgroundColor: colors.palette.black1C,
    height: 260,
  } as ViewStyle,

  BlackImageContainer: {
    backgroundColor: colors.palette.black,
    height: 52,
    width: 52,
    borderRadius: 26,
    position: 'absolute',
    zIndex: 2,
  } as ViewStyle,

  SunFlareImage: {
    height: 60,
    width: 60,
  } as ImageStyle,

  EditAvatarContainer: {
    display: 'flex',
    width: 60,
    height: 60,
    position: 'absolute',
    zIndex: 4,
  } as ViewStyle,

  EditAvatar: {
    width: 24,
    height: 24,
    position: 'absolute',
    bottom: 0,
    right: 0,
  } as ViewStyle,

  ThrowObjectIcon: {
    height: Device.horizontalScale(72),
    width: Device.horizontalScale(72),
    marginVertical: Device.verticalScale(5),
    marginHorizontal: Device.horizontalScale(5)
  } as ImageStyle,

  ThrowableContainer: {
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  EmojiListEmptyTextContainer: {
    position: 'absolute',
    zIndex: 9,
    elevation: 9,
  } as ViewStyle,

  ComingSoon: {
    color: colors.palette.white75,
    fontFamily: fonts.regular,
    fontSize: 18,
  } as TextStyle,

  LottieHeaderContainer: {
    flexDirection: 'row',
    width: '100%',
    height: 44,
    backgroundColor: colors.palette.black00,
    marginBottom: 5,
  } as ViewStyle,

  LottieHeaderButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
    marginHorizontal: 6,
  } as ViewStyle,

  SelectedLottieHeaderIconContainer: {
    backgroundColor: colors.palette.black4E,
    borderRadius: 6
  } as ViewStyle,

  LottieHeaderIcon: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  } as ImageStyle,

  LottieIcon: {
    height: EMOJI_WIDTH_HEIGHT,
    width: EMOJI_WIDTH_HEIGHT,
  } as ImageStyle,

  NotesInputContainer: {
    height: 279,
    width: Device.windowWidth,
    backgroundColor: colors.palette.black18,
    borderWidth: 2,
    borderColor: colors.palette.black4E,
    marginTop: '16%',
  } as ViewStyle,

  NotesTextInput: {
    backgroundColor: colors.palette.grey42,
    borderRadius: 4,
    marginTop: 5,
    marginHorizontal: 7,
    height: 145,
  } as ViewStyle,

  Input: {
    padding: 0,
    margin: 10,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  StaticNoteText: {
    color: colors.palette.grey9A,
    lineHeight: 14,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginTop: 12,
  } as TextStyle,

  CancelSaveButton: {
    height: 35,
    width: 115,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    alignSelf: 'center',
  } as ViewStyle,

  CancelButton: {
    backgroundColor: colors.palette.orange15,
  } as ViewStyle,

  SaveButton: {
    backgroundColor: colors.palette.green4E,
    marginLeft: 23,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  Flex: {
    flex: 1
  },

  TournamentScoreContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 60,
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
    display: 'none',
  } as ViewStyle,

  TournamentScoreNameDateContainer: {
    flexDirection: 'column',
    width: '60%',
    justifyContent: 'center',
    alignItems: 'flex-start',
    alignContent: 'flex-start',
  } as ViewStyle,

  TournamentScorePrizeContainer: {
    flexDirection: 'row',
    width: '20%',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  TournamentRankContainer: {
    flexDirection: 'column',
    width: '20%',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  TournamentNameText: {
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  TournamentDateText: {
    color: colors.palette.greyB3,
    fontSize: 12,
    marginTop: 2,
  } as TextStyle,

  TournamentPrizeText: {
    color: colors.palette.white,
    fontSize: 15,
    marginLeft: 3,
  } as TextStyle,

  TournamentRankValueText: {
    color: colors.palette.white,
    fontSize: 15,
  } as TextStyle,

  TournamentRankLabelText: {
    color: colors.palette.greyB3,
    fontSize: 12,
  } as TextStyle,

  TournamentPrizeImage: {
    width: 20,
    height: 20,
  } as ImageStyle,

  WhatAreStats: {
    height: 32,
    justifyContent: 'center',
    backgroundColor: colors.palette.black75,
    paddingHorizontal: 6,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WhatAreStatsPlayContainer: {
    height: 12,
    width: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueFD5,
    paddingLeft: 2,
  },

  WhatAreStatsText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 11,
    marginHorizontal: 4,
    marginTop: 1,
  } as TextStyle,
})
