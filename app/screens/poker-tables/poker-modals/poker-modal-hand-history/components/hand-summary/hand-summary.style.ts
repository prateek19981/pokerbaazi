import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ScrollView: {
    height: '100%',
    backgroundColor: colors.modalBackgroundColor
  } as ViewStyle,

  ScrollContentContainer: {
    flex: 1,
    paddingBottom: 70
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

  RightHeaderBox: {
    flex: 1,
    marginRight: 12,
    alignItems: 'flex-end'
  } as ViewStyle,

  ItemRightBox: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    maxWidth: '50%',
    gap: 2
  } as ViewStyle,

  CommunityCardContainer: {
    flexDirection: 'row',
    marginTop: 7
  } as ViewStyle,

  CommunityCardSecondaryContainer: {
    flexDirection: 'row',
    marginTop: -12
  } as ViewStyle,

  BombPotContainer: {
    paddingHorizontal: 4 * Device.tableScale,
    paddingVertical: 2 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    marginBottom: 2 * Device.tableScale,
    backgroundColor: colors.palette.yellow2505
  } as ViewStyle,

  BombPotText: {
    color: colors.palette.orange,
    fontSize: 8 * Device.tableScale,
    fontFamily: fonts.regular
  } as TextStyle,

  RITCard: {
    borderColor: colors.palette.grey,
    borderWidth: StyleSheet.hairlineWidth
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

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.white
  } as TextStyle,

  CommunityCardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  } as ViewStyle,

  HandTypeIcon: {
    height: 16,
    width: 16
  } as ImageStyle,

  ItemSelfText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.yellow85
  } as TextStyle,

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

  RedText: {
    color: colors.palette.redE85
  } as TextStyle,

  GreenText: {
    color: colors.palette.green8B
  } as TextStyle,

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

  PointText: {
    fontFamily: fonts.regular,
    fontSize: 14,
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

  cardIcon: {
    width: 23.5,
    height: 32.5,
    borderRadius: 3,
    marginRight: 3
  } as ViewStyle,

  LastCardsMargin: {
    marginLeft: 8
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute'
  } as ViewStyle,

  HoleCardsContainer: {
    flexDirection: 'row',
    marginTop: 7
  } as ViewStyle,

  HandTypeContainer: {
    marginRight: 13,
    width: 33,
    height: 15,
    borderRadius: 2,
    backgroundColor: colors.palette.black46,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftBoxDataContainer: {
    flexDirection: 'row',
    flex: 1
  },

  EventText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    width: 33,
    height: 15,
    marginVertical: 2,
    backgroundColor: colors.palette.black46,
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
  } as TextStyle

})
