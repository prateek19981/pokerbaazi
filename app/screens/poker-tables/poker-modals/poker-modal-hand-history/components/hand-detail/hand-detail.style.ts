import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ScrollView: {
    flex: 1,
    backgroundColor: colors.modalBackgroundColor
  } as ViewStyle,

  ScrollViewContentContainer: {
    justifyContent: 'center',
    paddingBottom: 70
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
    textAlign: 'center'
  } as TextStyle,

  ItemHeader: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    minHeight: 40,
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

  RoundContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: 60
  } as ViewStyle,

  HandTypeIcon: {
    height: 16,
    width: 16
  } as ImageStyle,

  ItemHeaderText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 17,
    color: colors.palette.white,
    width: 90,
    paddingRight: 15
  } as TextStyle,

  InfoRowRightBox: {
    flexDirection: 'row'
  } as ViewStyle,

  PlayerEventInfo: {
    flexDirection: 'row',
    width: 140
  } as ViewStyle,

  ItemHeaderCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ItemInfoRow: {
    marginLeft: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  } as ViewStyle,

  LastItemInfoRow: {
    marginBottom: 8
  } as ViewStyle,

  ItemContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.grey34
  } as ViewStyle,

  Item: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 6,
    justifyContent: 'space-between',
    minHeight: 70
    // backgroundColor: 'rgba(225, 255, 255, 0.3)',
  } as ViewStyle,

  PlayerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PositionText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white,
    borderRadius: 3,
    backgroundColor: colors.palette.black46,
    textAlign: 'center',
    paddingHorizontal: 6,
    marginRight: 12
  } as TextStyle,

  ItemSelfText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.yellow85
  } as TextStyle,

  ItemRightBox: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    maxWidth: '50%',
    gap: 2
  } as ViewStyle,

  EVText: {
    color: colors.palette.redF27,
    fontSize: 10,
    fontFamily: fonts.medium,
    textAlign: 'right'
  } as TextStyle,

  EVBorder: {
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginBottom: 4
  } as ImageStyle,

  RoundsEVBorder: {
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginBottom: 4,
    position: 'absolute',
    right: 10
  } as ImageStyle,

  SplashTypeText: {
    borderColor: colors.palette.orangeE9C,
    borderWidth: 0.5,
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 8,
    color: colors.palette.yellowD9,
    backgroundColor: colors.palette.black1C1
  } as TextStyle,

  SplashInfoIcon: {
    padding: 4,
    backgroundColor: colors.palette.black1C1,
    borderRadius: 4,
    borderColor: colors.palette.orangeE9C,
    borderWidth: 0.5,
    minWidth: 65 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashInfoIconText: {
    fontSize: 8 * Device.tableScale,
    color: colors.palette.orangeE9C,
    fontFamily: fonts.bold
  } as TextStyle,

  SplashInfoIconTitle: {
    fontFamily: fonts.regular
  } as TextStyle,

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
    marginTop: 18
  } as TextStyle,

  RedText: {
    color: colors.palette.redE85
  } as TextStyle,

  GreenText: {
    color: colors.palette.green8B
  } as TextStyle,

  HoleCardsContainer: {
    flexDirection: 'row',
    marginTop: 7
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute'
  } as ViewStyle,

  ItemShowdownHeader: {
    marginTop: 8
  } as ViewStyle,

  ItemSelfRoundText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.yellow85,
    width: 90,
    paddingRight: 15
  } as TextStyle,

  HeaderContainer: {
    paddingVertical: 11,
    minHeight: 78,
    paddingLeft: 20,
    borderBottomWidth: 1,
    borderColor: colors.palette.grey34,
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row'
  } as ViewStyle,

  LeftHeaderBox: {
    alignItems: 'center'
  } as ViewStyle,

  CommunityCardContainer: {
    flexDirection: 'row',
    marginTop: 7
  } as ViewStyle,

  RITCard: {
    borderColor: colors.palette.grey,
    borderWidth: StyleSheet.hairlineWidth
  } as ViewStyle,

  CommunityCardSecondBoardContainer: {
    flexDirection: 'row',
    marginTop: -12
  } as ViewStyle,

  CardsContainer: {
    paddingVertical: 4
  } as ViewStyle,

  RightHeaderBox: {
    flex: 1,
    marginTop: 21,
    marginRight: 12,
    alignItems: 'flex-end'
  } as ViewStyle,

  TotalPotText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey82
  } as TextStyle,

  PotAmountText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 20,
    color: colors.palette.white
  } as TextStyle,

  ItemTextCommunityCards: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,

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
    marginRight: 22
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
    top: -10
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
    paddingBottom: 4
  } as ImageStyle,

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
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsDivider: {
    fontFamily: fonts.regular,
    color: colors.palette.grey646,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsBoldText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVDetailContainer: {
    marginHorizontal: 8,
    paddingTop: 4,
    borderBottomStartRadius: 8,
    borderBottomEndRadius: 8
  } as ViewStyle,

  LoseTypeText: {
    color: colors.palette.white
  } as TextStyle,

  SplashInfoContainer: {
    flexDirection: 'row',
    paddingVertical: 5,
    paddingBottom: 10,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  SplashItem: {
    // alignItems: 'center',
  } as ViewStyle,

  SplashAmount: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.red467
  } as TextStyle,

  SplashText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.yellowD9
  } as TextStyle,

  OperatorText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    marginHorizontal: 4,
    color: colors.palette.white
  } as TextStyle,

  PotAmount: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  PotText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey050
  } as TextStyle,

  WinAmount: {
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.regular,
    color: colors.palette.green8B
  } as TextStyle,

  WinHandStrength: {
    fontSize: 10,
    lineHeight: 18,
    fontFamily: fonts.regular,
    color: colors.palette.yellow85
  } as TextStyle,

  HandTypeContainer: {
    flexDirection: 'row',
    position: 'absolute',
    right: 10 * Device.tableScale,
    gap: 5 * Device.tableScale
  } as ViewStyle,

  BombPotInfoContainer: {
    flexDirection: 'row',
    padding: 4 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    backgroundColor: colors.palette.black2A30,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4 * Device.tableScale
  } as ViewStyle,

  BombPotIcon: {
    width: 24 * Device.tableScale,
    height: 24 * Device.tableScale
  } as ImageStyle,

  BombPotTextContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BombPotText: {
    color: colors.palette.orange,
    fontSize: 8 * Device.tableScale,
    fontFamily: fonts.semibold
  } as TextStyle,

  BombPotAmount: {
    fontSize: 8 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.orange
  } as TextStyle

})
