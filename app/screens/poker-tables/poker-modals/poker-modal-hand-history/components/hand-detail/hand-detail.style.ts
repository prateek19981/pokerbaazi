import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ScrollView: {
    flex: 1,
    backgroundColor: colors.palette.black18,
  } as ViewStyle,

  ScrollViewContentContainer: {
    justifyContent: 'center',
    paddingBottom: 70,
  } as ViewStyle,

  Center: {
    height: Device.windowHeight / 2 + 80,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'none'
  } as ViewStyle,

  NoHandText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  ItemHeader: {
    backgroundColor: colors.palette.black46,
    height: 40,
    width: '100%',
    paddingLeft: 8,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SummaryItemHeader: {
    backgroundColor: colors.palette.black46,
    height: 40,
    width: '100%',
    paddingLeft: 8,
    alignItems: 'center',
    flexDirection: 'row',
    display: 'none'
  } as ViewStyle,

  cardIcon: {
    width: 23.5,
    height: 32.5,
    borderRadius: 3,
    marginRight: 2
  } as ViewStyle,

  LastCardsMargin: {
    marginLeft: 26
  } as ViewStyle,

  ThirdCardMargin: {
    marginRight: 14
  } as ViewStyle,

  ItemHeaderText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.white,
    width: 60
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    width: 90,
    paddingRight: 15,
  } as TextStyle,

  InfoRowRightBox: {
    flexDirection: 'row',
  } as ViewStyle,

  PlayerEventInfo: {
    flexDirection: 'row',
    width: 140
  } as ViewStyle,

  PlayerNameConatiner: {
    width: 90,
    paddingRight: 15,
  } as ViewStyle,

  EventText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    width: 40,
    height: 15,
    marginVertical: 2,
    backgroundColor: colors.palette.black46,
    textAlign: 'center',
    marginRight: 22,
  } as TextStyle,

  ItemHeaderCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ItemInfoRow: {
    marginLeft: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  } as ViewStyle,

  ItemContainer: {
    marginTop: 6,
    height: 65,
    paddingLeft: 20,
    borderBottomWidth: 1,
    borderColor: colors.palette.grey34,
    flexDirection: 'row'
  } as ViewStyle,

  ItemLeftBox: {
    width: 122
  } as ViewStyle,

  PlayerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  PositionText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    marginRight: 13,
    width: 33,
    height: 15,
    borderRadius: 2,
    backgroundColor: colors.palette.black46,
    textAlign: 'center'
  } as TextStyle,

  ItemSelfText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.yellow85
  } as TextStyle,

  ItemRightBox: {
    flex: 1,
    marginRight: 10,
    alignItems: 'flex-end',
  } as ViewStyle,

  EVText: {
    color: colors.palette.redF27,
    fontSize: 10,
    fontFamily: fonts.medium,
    textAlign: 'right',
  } as TextStyle,

  EVBorder: {
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginBottom: 4
  } as ViewStyle,

  RoundsEVBorder: {
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginBottom: 4,
    position: 'absolute',
    right: 10
  } as ViewStyle,

  PointText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.green78
  } as TextStyle,

  EVPointText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 20,
    color: colors.palette.white
  } as TextStyle,

  MarginTop: {
    marginTop: 18,
  } as TextStyle,

  RedText: {
    color: colors.palette.redE85
  } as TextStyle,

  GreenText: {
    color: colors.palette.green8B
  } as TextStyle,

  WinTypeText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.yellow85
  } as TextStyle,

  LoseTypeText: {
    color: colors.palette.white
  } as TextStyle,

  HoleCardsContainer: {
    flexDirection: 'row',
    marginTop: 7,
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
  } as ViewStyle,

  ItemShowdownHeader: {
    marginTop: 8,
  } as ViewStyle,

  ItemSelfRoundText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.yellow85,
    width: 90,
    paddingRight: 15,
  } as TextStyle,

  HeaderContainer: {
    paddingVertical: 11,
    minHeight: 78,
    paddingLeft: 20,
    borderBottomWidth: 1,
    borderColor: colors.palette.grey34,
    backgroundColor: colors.palette.black1C,
    flexDirection: 'row'
  } as ViewStyle,

  LeftHeaderBox: {
    alignItems: 'center'
  } as ViewStyle,

  CommunityCardContainer: {
    flexDirection: 'row',
    marginTop: 7
  } as ViewStyle,

  CommunityCardRITContainer: {
    flexDirection: 'row',
    marginTop: -12,
  } as ViewStyle,

  RightHeaderBox: {
    flex: 1,
    marginTop: 21,
    marginRight: 30,
    alignItems: 'flex-end',
  } as ViewStyle,

  TotalPotText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey82
  } as TextStyle,

  PotAmountText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.white
  } as TextStyle,

  ItemTextCommunityCards: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,

  RITCard: {
    borderColor: colors.palette.grey,
    borderWidth: StyleSheet.hairlineWidth
  } as ViewStyle,

  HandTextView: {
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  FoldText: {
    color: colors.palette.black21,
    backgroundColor: colors.palette.green36,
    marginRight: 0
  } as TextStyle,

  MuckText: {
    backgroundColor: colors.palette.black,
    marginRight: 0
  } as TextStyle,

  EVStatsContainer: {
    paddingHorizontal: 10,
    position: 'relative',
    top: -10,
    minHeight: 32
  },

  EVHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    top: -10,
  },

  EVValue: {
    color: colors.palette.greyBDB
  },

  EVHeading: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.green78
  } as TextStyle,

  EVBackground: {
    flexDirection: 'column',
    marginTop: 20,
    marginBottom: -4
  },

  EVContainer: {
    // backgroundColor: colors.palette.red,
    // borderBottomWidth: 5,
    // borderColor: colors.black
    paddingBottom: 4,
  } as ViewStyle,

  EVUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8
  } as ViewStyle,

  EVStatsRow: {
    flexDirection: 'row'
  } as ViewStyle,

  EVStatsText: {
    color: colors.palette.grey909,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsDivider: {
    color: colors.palette.grey646,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsBoldText: {
    color: colors.palette.greyBDB,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVDetailContainer: {
    marginHorizontal: 8,
    paddingTop: 4,
    borderBottomStartRadius: 8,
    borderBottomEndRadius: 8,
  } as ViewStyle,
})
