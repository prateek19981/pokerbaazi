import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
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
    alignItems: 'flex-start',
    marginRight: 10,
    marginLeft: 30,
    // marginLeft: 10,
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    flex: 0.5,
    marginRight: 20,
    marginLeft: 10,
    alignItems: 'flex-start',
    justifyContent: 'center',
  } as ViewStyle,

  FourthItemRowContent: {
    flex: 0.6,
    // marginRight: 12,
    alignItems: 'center',
    paddingEnd: 5,
    // alignContent: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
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
    color: colors.palette.black4E,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryLevel: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.medium,
  } as TextStyle,

  CardContainer: {
    flex: 1,
    height: 56,
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginBottom: 12,
    // paddingHorizontal: 8,
    // paddingVertical: 20,
  } as ViewStyle,

  PrizeIcon: {
    width: 24,
    height: 24,
    marginRight: 5,
  },

  Points: {
    // alignSelf: 'center',
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    // textAlign: 'center',
    lineHeight: 23,
  } as TextStyle,

  PointsText: {
    // alignSelf: 'center',

    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 10,
    // textAlign: 'center',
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
    // flex: 1,
    flexDirection: 'row',
    paddingBottom: 20,
    // marginTop: 14,
    marginHorizontal: 5,
  } as ViewStyle,

  WinnerName: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  BadgeView: {
    // flex: 1,
    marginTop: 6,
  } as ViewStyle,

  Badge: {
    // position: 'absolute',
    alignSelf: 'center',
  } as ViewStyle,

  BadgeInnerView: {
    flex: 1,
    // alignSelf: 'flex-start',
    // alignItems: 'center',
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
    // flex: 0.7,
    justifyContent: 'center',
    // marginBottom: 32
  } as ViewStyle,

  floatView: {
    position: 'absolute',
    bottom: 40,
    // marginHorizontal: 16,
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
  }
})
