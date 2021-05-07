import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  },

  LeaderboardInfoSection: {
    paddingVertical: 16,
    alignContent: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey
  } as ViewStyle,

  LeaderboardInfoText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey
  } as TextStyle,

  SelectLeaderboard: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    // fontWeight: '500',
    color: colors.palette.blue04,
    marginTop: 13
  } as TextStyle,

  Row: {
    flexDirection: 'row',
  },

  HeaderContentContainer: {
    borderBottomWidth: 10,
    borderColor: colors.palette.greyF2,
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    marginTop: 52,
    paddingVertical: 10,
    justifyContent: 'space-around',
  } as ViewStyle,

  RankContainer: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  TextCaption: {
    marginRight: 10,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  FlatListContentContainer: {
    // flexGrow: 1 ,
    marginVertical: 10,
    paddingBottom: 20
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  ItemContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  } as ViewStyle,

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
    justifyContent: 'center'
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'center',
    marginRight: 30,
    // marginLeft: 30,
    marginLeft: 10,
    justifyContent: 'center'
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
    overflow: 'hidden'
  },

  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  MRB12: {
    // marginBottom: 12,
  },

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
    marginHorizontal: 20
  } as ViewStyle,

  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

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

  TournamentFilterText: {
    fontSize: 12,
    textAlign: 'left',
    lineHeight: 17,
    color: colors.palette.blue04,
  } as TextStyle,

  ActiveTournamentFilterText: {
    fontSize: 12,
    textAlign: 'left',
    lineHeight: 17,
    color: colors.palette.white,
  } as TextStyle,

  TournamentFilterView: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    borderRadius: 100,
    marginLeft: 10,
    marginVertical: 8,
  } as ViewStyle,

  ActiveTournamentFilterView: {
    flex: 1,
    padding: 10,
    backgroundColor: colors.palette.blue04,
    borderRadius: 100,
    marginLeft: 10,
    marginVertical: 8,
  } as ViewStyle,

  WinnerTopContainer: {
    marginTop: 9,
    justifyContent: 'center',
  } as ViewStyle,

  floatView: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
  } as ViewStyle,

  NoDataAvailable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MR10: {
    marginRight: 10
  },

  ML20: {
    marginLeft: -20
  },

  ModalIcon: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1
  } as ViewStyle,

  ModalInfoContainer: {
    marginTop: 38,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  ModalInfoInnerConatiner: {
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 24,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between'
  } as ViewStyle,

  ModalHeading: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 18,
    lineHeight: 21,
    marginBottom: 12,
    textAlign: 'center'
  } as TextStyle,

  ModalFD: {
    flexDirection: 'row'
  },

  TopUserPoints: {
    position: 'absolute',
    top: 110,
    alignSelf: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonContainer: {
    marginTop: 24,
    height: 41,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  OkText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  infoTextView: {
    marginTop: 16,
    width: 268
  } as ViewStyle,

  ModalLabel: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
    textAlign: 'left'
  } as TextStyle,

  ModalValue: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.palette.greyFC,
    fontFamily: fonts.regular,
    textAlign: 'left'
  } as TextStyle,

  BottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
  } as ViewStyle,

  PickerContainer: {
    backgroundColor: colors.palette.white,
    position: 'absolute',
    bottom: 0,
    width: '100%'
  } as ViewStyle,

  PickerHeaderContainer: {
    backgroundColor: colors.palette.whiteF8,
    height: 44,
    justifyContent: 'space-between',
    padding: 9,
    flexDirection: 'row',
  } as ViewStyle,

  PickerTypeText: {
    fontSize: 15,
    color: colors.palette.grey8B,
    paddingLeft: 11,
  } as TextStyle,

  PickerDone: {
    fontSize: 15,
    color: colors.palette.blueAFF
  } as TextStyle,

  ViewContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 5,
    marginBottom: 1
  } as ViewStyle,

  PlaceholderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  InputAndroidPicker: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.darkGrey,
    marginBottom: 0,
    // borderBottomWidth: 1,
    // borderBottomColor: colors.palette.greyDB,
    height: 24
  } as TextStyle,

  InputAndroidContainer: {
    zIndex: 10,
    marginRight: 40,
    borderWidth: 1,
    borderColor: colors.palette.transparent
  } as ViewStyle,

})
