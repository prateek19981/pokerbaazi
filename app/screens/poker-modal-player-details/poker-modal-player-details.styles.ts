import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  EmojiContainer: {
    alignItems: 'center',
    flex: 1,
  },

  PlayerIconStyle: {
    position: 'absolute',
    zIndex: 3,
    width: 52,
    height: 52,
  },

  Container: {
    width: Device.windowWidth,
    backgroundColor: colors.palette.black18,
    borderWidth: 2,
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

  OverlappedProgressView: {
    position: 'absolute',
    top: 1,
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
    height: Device.verticalScale(165),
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
    fontFamily: fonts.regular,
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
    fontFamily: fonts.regular,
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
    alignItems: 'center',
    width: '20%',
    height: 61,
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
    color: colors.palette.white,
    lineHeight: 18,
    fontSize: 15,
    fontFamily: fonts.regular,
  } as TextStyle,

  CategoryText: {
    color: colors.palette.grey9A,
    lineHeight: 13,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginRight: 4,
  } as TextStyle,

  ProgressBarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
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
    color: colors.palette.yellow42,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginLeft: 5,
  } as TextStyle,

  BluePercentageText: {
    color: colors.palette.blueE3,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginRight: 3,
  } as TextStyle,

  ShowDownProgressContainer: {
    position: 'absolute',
    top: 0,
    width: Device.horizontalScale(270),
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
    fontSize: 12,
    fontFamily: fonts.regular,
    marginLeft: 16,
    marginBottom: Device.horizontalScale(5),
  } as TextStyle,

  PLayerStatsContainer: {
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  LottieContainer: {
    backgroundColor: colors.palette.black1C,
    height: 219,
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

  FreeTrialText: {
    fontFamily: fonts.medium,
    color: colors.palette.grey9A,
    paddingHorizontal: Device.horizontalScale(10),
    marginBottom: Device.verticalScale(5)
  } as TextStyle,

  ThrowObjectIcon: {
    height: Device.horizontalScale(72),
    width: Device.horizontalScale(72),
    marginVertical: Device.verticalScale(5),
    marginHorizontal: Device.horizontalScale(5)
  } as ImageStyle,

  LottieIcon: {
    height: Device.horizontalScale(72),
    width: Device.horizontalScale(72)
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

  SaveContainer: {
    marginLeft: 23,
  },

  ButtonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    alignSelf: 'center',
  } as ViewStyle,

  CancelButton: {
    height: 35,
    width: 115,
    backgroundColor: colors.palette.orange15,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  SaveButton: {
    height: 35,
    width: 115,
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  Flex: {
    flex: 1
  }

})
