import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const DEFINED_SCALE = 16

export const styles = StyleSheet.create({
  ScrollView: {
    borderTopWidth: 1,
    borderColor: colors.palette.grey08,
    padding: DEFINED_SCALE,
    paddingHorizontal: 10,
    overflow: 'hidden'
  } as ViewStyle,

  ScrollContentContainer: {
    paddingBottom: 100
  } as ViewStyle,

  Center: {
    justifyContent: 'center',
    alignItems: 'center',
    height: Device.windowHeight / 2 + 80,
    display: 'none'
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black18,
    borderTopWidth: 1,
    borderColor: colors.palette.grey34
  } as ViewStyle,

  PlayerDetails: {
    paddingHorizontal: 8
  } as ViewStyle,

  ItemContainer: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.gray34,
    paddingVertical: 14
  } as ViewStyle,

  Item: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderContainer: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: colors.palette.blueE2C,
    flexDirection: 'row',
    alignItem: 'center',
    justifyContent: 'space-between',
    padding: DEFINED_SCALE,
    paddingTop: DEFINED_SCALE / 2
  } as ViewStyle,

  LeftHeaderContainer: {
    gap: 4
  } as ViewStyle,

  PotDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: DEFINED_SCALE,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.gray34
  } as ViewStyle,

  BombPotContainer: {
    padding: 4,
    borderRadius: 4,
    backgroundColor: colors.palette.yellow2505,
    alignSelf: 'flex-start'
  } as ViewStyle,

  BombPotText: {
    color: colors.palette.orange,
    fontSize: 8,
    fontFamily: fonts.medium
  } as TextStyle,

  ItemRightBox: {
    marginTop: 2,
    alignItems: 'flex-end',
    gap: 4
  } as ViewStyle,

  HoleCards: {
    height: 32,
    marginLeft: 4,
    marginTop: 2
  } as ViewStyle,

  CommunityCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  CommunityCardSecondBoardContainer: {
    flexDirection: 'row',
    marginTop: -6
  } as ViewStyle,

  PlayerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NoHandText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  HandsContainer: {
    borderRadius: 12,
    backgroundColor: colors.palette.black252,
    marginTop: -8
  } as ViewStyle,

  HandTypeContainer: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center'
  } as ViewStyle,

  ItemText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ItemTextName: {
    marginLeft: 4,
    fontSize: 11,
    fontFamily: fonts.medium,
    maxWidth: 112
  } as TextStyle,

  CommunityCardsText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ItemSelfText: {
    color: colors.palette.yellow85
  } as TextStyle,

  TotalPotText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.palette.grey909
  } as TextStyle,

  PotAmountText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  PlayerInfo: {
    gap: 2
  } as ViewStyle,

  NamePositionContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PositionText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white,
    borderRadius: 3,
    backgroundColor: colors.palette.grey3F,
    textAlign: 'center',
    minWidth: 34,
    paddingHorizontal: 4,
    alignSelf: 'flex-start'
  } as TextStyle,

  RedText: {
    color: colors.palette.redE85
  } as TextStyle,

  GreenText: {
    color: colors.palette.green8B
  } as TextStyle,

  EVText: {
    color: colors.palette.redF27,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  EVBorder: {
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  SplashTypeText: {
    fontSize: 9,
    fontFamily: fonts.semibold,
    color: colors.palette.yellowD9
  } as TextStyle,

  PointText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.palette.green78
  } as TextStyle,

  WinTypeText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 17,
    color: colors.palette.yellow85
  } as TextStyle,

  LoseTypeText: {
    color: colors.palette.white
  } as TextStyle,

  CardIcon: {
    width: 23.5,
    height: 32.5,
    borderRadius: 3,
    marginLeft: -4
  } as ViewStyle,

  CommunityCardsContainer: {
    gap: 6,
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  HandTypeIcon: {
    height: 16,
    width: 16
  } as ImageStyle,

  RightHeaderBox: {
    flex: 1,
    marginRight: 12,
    alignItems: 'flex-end'
  } as ViewStyle,

  LastCardsMargin: {
    marginLeft: 8
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute'
  } as ViewStyle,

  HoleCardsContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  LeftBoxDataContainer: {
    flexDirection: 'row',
    flex: 1
  },

  EventText: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    paddingVertical: 2,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  HandTextView: {
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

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
  },

  EVBackground: {
    flexDirection: 'column'
  },

  EVCashoutTagContainer: {
    paddingHorizontal: 4,
    backgroundColor: colors.palette.black091,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    borderRadius: 4,
    borderWidth: 1,
    height: 24,
    borderColor: colors.palette.blue8C4
  } as ViewStyle,

  SplashTagContainer: {
    backgroundColor: colors.palette.black1C1,
    borderColor: colors.palette.orangeE9C,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    height: 24
  } as ViewStyle,

  SplashAmount: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.red467
  } as TextStyle,

  SplashText: {
    fontSize: 12,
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
    fontFamily: fonts.regular,
    color: colors.palette.green8B
  } as TextStyle,

  WinHandStrength: {
    fontSize: 10,
    lineHeight: 18,
    fontFamily: fonts.regular,
    color: colors.palette.yellow85
  } as TextStyle,

  EVCashoutImage: {
    height: 10,
    width: 10
  } as ImageStyle,

  EVCashoutText: {
    fontSize: 9,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  EventContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    width: 40
  } as ViewStyle,

  ActionText: {
    width: null,
    paddingHorizontal: 4
  } as TextStyle,

  GreyBackground: {
    backgroundColor: colors.palette.grey3F
  } as ViewStyle,

  PlayerSpecialFeature: {
    flexDirection: 'row',
    gap: 8
  } as ViewStyle
})
