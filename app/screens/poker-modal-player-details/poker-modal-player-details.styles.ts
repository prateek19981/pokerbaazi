import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black90,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 400,
  } as ViewStyle,

  ModalStyle: {
    margin: 0,
    zIndex: 400,
  } as ViewStyle,

  NoteInputModal: {
    justifyContent: 'flex-start',
  },
  SaveContainer: {
    marginLeft: 23,
  },
  EmojiContainer: {
    alignItems: 'center',
    flex: 1,
    // justifyContent: 'space-between',
  },
  EmojiView: {
    width: '25%',
    alignItems: 'center',
    padding: 10,
  },
  PlayerIconStyle: {
    position: 'absolute',
    zIndex: 3,
    width: 52,
    height: 52,
  },
  InfoIconStyles: {
    position: 'absolute',
    top: -10,
    right: -18,
  },
  YellowBg: {
    backgroundColor: colors.palette.yellowE3,
  },
  OrangeBg: {
    backgroundColor: colors.palette.orange23,
  },
  RedBg: {
    backgroundColor: colors.palette.red45,
  },
  PinkBg: {
    backgroundColor: colors.palette.pink87,
  },
  BlueBg: {
    backgroundColor: colors.palette.blueBF,
  },
  TurquoiseBg: {
    backgroundColor: colors.palette.turquoiseBF,
  },
  RowContainer: {
    flexDirection: 'row',
  },

  Container: {
    width: Dimensions.get('window').width,
    backgroundColor: colors.palette.black18,
    borderWidth: 2,
    borderColor: colors.palette.black4E,
  } as ViewStyle,

  UserDetailContainer: {
    height: 85,
  } as ViewStyle,

  StatisticHeader: {
    height: 38,
    backgroundColor: colors.palette.black1C,
    flexDirection: 'row',
  } as ViewStyle,

  StatisticContainer: {
    height: 186,
  } as ViewStyle,

  OverlapedProgressView: {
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
    height: 191,
  } as ViewStyle,

  SubUserDetailContainer: {
    marginLeft: 28,
    marginRight: 12,
    marginTop: 12,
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

  PlaceInfoContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DeviceText: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginRight: 5,
  } as TextStyle,

  UserDetailView: {
    justifyContent: 'center',
    flex: 1,
    paddingLeft: 10,
  } as ViewStyle,

  UserNameLevelContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  } as ViewStyle,

  UserGroupText: {
    color: colors.palette.yellow60,
    lineHeight: 12,
    fontSize: 9,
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

  StatsFirstHeader: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatsSecondHeader: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  BlueBarView: {
    backgroundColor: colors.palette.blueE7,
    width: 65,
    height: 2,
    position: 'absolute',
    bottom: 0,
  } as ViewStyle,

  SubStatContainer: {
    height: 122,
    borderColor: colors.palette.grey,
    borderBottomWidth: 0.5,
  } as ViewStyle,

  FirstRowStatView: {
    height: 61,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  SecondRowStatView: {
    height: 61,
    borderColor: colors.palette.grey,
    borderTopWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  SeparateStatView: {
    alignItems: 'center',
    width: 80,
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

  TourneyProgressView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 64,
  } as ViewStyle,

  SeparateProgressView: {
    alignItems: 'center',
    width: 100,
  } as ViewStyle,

  ProgressText: {
    color: colors.palette.grey9A,
    lineHeight: 11,
    fontSize: 9,
    fontFamily: fonts.regular,
  } as TextStyle,

  ProgressTextOrange: {
    color: colors.palette.yellow42,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  ProgressTextBlue: {
    color: colors.palette.blueE3,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  ProgressTextGreen: {
    color: colors.palette.green48,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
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

  PercentageContainer: {
    position: 'absolute',
    width: 257,
    height: 40,
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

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
    marginTop: 5,
    marginHorizontal: 7,
    height: 102,
  } as ViewStyle,

  NotesPlaceholder: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginLeft: 10,
    marginTop: 10,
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
  } as TextStyle,

  NotesInputWrapper: {
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.black90,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 400,
  } as ViewStyle,

  NotesInputContainer: {
    height: 279,
    width: Dimensions.get('window').width,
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

  LottieContainer: {
    backgroundColor: colors.palette.black1C,
    // width: Dimensions.get('window').width,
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

  EditText: {
    fontSize: 10,
    color: colors.palette.white,
    textAlign: 'center',
  } as ViewStyle,

  LottieIcon: {
    height: 72,
    width: 72,
  } as ImageStyle,
})
