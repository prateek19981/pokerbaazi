import { CARD_ASPECT_RATIO } from '@assets'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const DEFINED_SCALE = 12
const CARD_WIDTH = 23.5
const CARD_HEIGHT = CARD_WIDTH / CARD_ASPECT_RATIO

export const styles = StyleSheet.create({

  ScrollViewContentContainer: {
    justifyContent: 'center',
    paddingBottom: 120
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: DEFINED_SCALE
  } as ViewStyle,

  ItemHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1
  } as ViewStyle,

  RoundContainer: {
    margin: DEFINED_SCALE,
    gap: DEFINED_SCALE
  } as ViewStyle,

  TurnsContainer: {
    backgroundColor: colors.palette.blueE2C,
    borderRadius: 12,
    marginTop: 16
  } as ViewStyle,

  CardIcon: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: colors.palette.black10
  } as ViewStyle,

  LastCardsMargin: {
    marginLeft: 12
  } as ViewStyle,

  ThirdCardMargin: {
    marginRight: 14
  } as ViewStyle,

  ItemHeaderText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  PlayerInfo: {
    gap: 2,
    maxWidth: '60%'
  } as ViewStyle,

  ItemText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 12
  } as TextStyle,

  Amount: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    lineHeight: 17,
    color: colors.palette.white
  } as TextStyle,

  UserAction: {
    alignItems: 'flex-end'
  } as ViewStyle,

  InfoRowRightBox: {
    flexDirection: 'row'
  } as ViewStyle,

  PlayerEventInfo: {
    flexDirection: 'row',
    width: 140
  } as ViewStyle,

  CardsContainer: {
    paddingVertical: 4
  } as ViewStyle,

  ItemHeaderCardContainer: {
    flexDirection: 'row',
    marginLeft: 5
  } as ViewStyle,

  SecondBoardCardContainer: {
    flexDirection: 'row',
    marginTop: -18
  } as ViewStyle,

  ItemInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  ItemInfoRowFaded: {
    opacity: 0.5
  } as ViewStyle,

  RoundInfoContainer: {
    backgroundColor: colors.palette.black252,
    borderRadius: 12,
    padding: DEFINED_SCALE,
    gap: 12
  } as ViewStyle,

  PlayerDetailsOverview: {
    paddingHorizontal: DEFINED_SCALE
  } as ViewStyle,

  ItemContainer: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey08,
    paddingVertical: 10
  } as ViewStyle,

  Item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    alignItems: 'flex-start'
  } as ViewStyle,

  PositionText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white,
    borderRadius: 3,
    backgroundColor: colors.palette.grey3F,
    textAlign: 'center',
    paddingHorizontal: 6,
    width: 40
  } as TextStyle,

  ItemSelfText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.yellow85
  } as TextStyle,

  ItemRightBox: {
    alignItems: 'flex-end'
  } as ViewStyle,

  HoleCards: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    marginLeft: 4,
    marginBottom: 4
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
    borderRadius: 6,
    borderColor: colors.palette.orangeE9C,
    borderWidth: 1,
    minWidth: 65,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashInfoIconText: {
    fontSize: 10,
    color: colors.palette.orangeE9C,
    fontFamily: fonts.medium
  } as TextStyle,

  HandTypeContainer: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center'
  } as ViewStyle,

  BombPotInfoContainer: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 6,
    backgroundColor: colors.palette.black2A30,
    alignItems: 'center',
    gap: 5
  } as ViewStyle,

  BombPotIcon: {
    width: 18,
    height: 18
  } as ImageStyle,

  BombPotText: {
    color: colors.palette.orange,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  BombPotAmount: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.orange
  } as TextStyle,

  BombPotAmountBB: {
    fontSize: 8
  } as TextStyle,

  PointText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.palette.green78
  } as TextStyle,

  EVPointText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 20,
    color: colors.palette.white
  } as TextStyle,

  RedText: {
    color: colors.palette.redE85
  } as TextStyle,

  GreenText: {
    color: colors.palette.green8B
  } as TextStyle,

  HoleCardsContainer: {
    flexDirection: 'row',
    marginTop: 4
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute'
  } as ViewStyle,

  ItemShowdownHeader: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16
  } as ViewStyle,

  ItemSelfRoundText: {
    color: colors.palette.yellow85
  } as TextStyle,

  HeaderContainer: {
    borderColor: colors.palette.grey34,
    backgroundColor: colors.palette.blueE2C,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: DEFINED_SCALE,
    paddingBottom: 26
  } as ViewStyle,

  HandHistory: {
    backgroundColor: colors.palette.black252,
    marginTop: -10,
    borderRadius: 12
  } as ViewStyle,

  PotAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: DEFINED_SCALE,
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey08
  } as ViewStyle,

  LeftHeaderBox: {
    alignItems: 'center'
  } as ViewStyle,

  CommunityCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  CommunityCardSecondBoardContainer: {
    flexDirection: 'row',
    marginTop: -6
  } as ViewStyle,

  RightHeaderBox: {
    flex: 1,
    marginTop: 21,
    marginRight: 12,
    alignItems: 'flex-end'
  } as ViewStyle,

  TotalPotText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.grey909
  } as TextStyle,

  PotAmountText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ItemTextCommunityCards: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  EventContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    width: 40
  } as ViewStyle,

  GreyBackground: {
    backgroundColor: colors.palette.grey3F
  } as ViewStyle,

  EventText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: DEFINED_SCALE,
    color: colors.palette.white,
    marginVertical: 2,
    textAlign: 'center'
  } as TextStyle,

  ActionText: {
    width: 48
  } as TextStyle,

  HandTypeIcon: {
    height: 16,
    width: 16
  } as ImageStyle,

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
    // backgroundColor: colors.palette.red,
    // borderBottomWidth: 5,
    // borderColor: colors.black
    paddingBottom: 4
  } as ImageStyle,

  EVUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8
  } as ViewStyle,

  EVStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  FeatureContainer: {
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4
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

  RowContainer: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  SliderRoundText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.greyBDB
  } as TextStyle,

  SelectedRoundText: {
    color: colors.palette.white
  } as TextStyle,

  Selector: {
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    backgroundColor: colors.palette.blueE7,
    height: 4,
    width: '100%'
  } as ViewStyle,

  InnerRoundContainer: {
    flexDirection: 'row',
    paddingHorizontal: DEFINED_SCALE,
    gap: 30
  } as ViewStyle,

  TopRoundContainer: {
    minHeight: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SelectedBorder: {
    borderBottomColor: colors.palette.blueE7,
    borderBottomWidth: 2.4
  } as ViewStyle,

  UnSelectedBorder: {
    borderBottomWidth: 0
  } as ViewStyle,

  //New Styles from EV Cashout

  EVExpandedContainer: {
    position: 'absolute',
    top: 2,
    width: '95%',
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: colors.palette.blueE2C,
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 4,
    transformOrigin: 'top'
  } as ViewStyle,

  EVPotRowContainer: {
    justifyContent: 'space-between',
    paddingVertical: 6

  } as ViewStyle,

  EVPotRowBottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.white14
  } as ViewStyle,

  EVPotRowContent: {
    flexDirection: 'row'
  } as ViewStyle,

  EVPotAmountText: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular
  } as TextStyle,

  SplashEvInfoText: {
    color: colors.palette.greyA6A,
    fontSize: 8,
    fontFamily: fonts.regular,
    marginTop: 4
  } as TextStyle,

  PlayerItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  PlayerItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  PlayerItemWinningAmountContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 2
  } as ViewStyle,

  PlayerNameContainer: {
    flexDirection: 'column'
  } as ViewStyle,

  PlayerDetailsTagsContainer: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  WinningsAmountAndDropdownContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    marginTop: 3
  } as ViewStyle,

  SplashInfoText: {
    color: colors.palette.yellowD9,
    fontSize: 9,
    fontFamily: fonts.medium
  } as TextStyle,

  DropdownButton: {
    height: 12,
    width: 12,
    borderColor: colors.palette.white,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ListContainer: {
    paddingHorizontal: 12
  } as ViewStyle,

  EVCashoutTag: {
    alignSelf: 'center',
    marginRight: 4
  } as ViewStyle,

  SharedBonusText: {
    marginTop: 4,
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  FeatureInnerContainer: {
    alignItems: 'flex-end',
    gap: 4
  } as ViewStyle
})
