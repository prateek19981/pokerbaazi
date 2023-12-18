import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ScrollView: {
    height: '100%',
    backgroundColor: colors.modalBackgroundColor,
  } as ViewStyle,

  ScrollContentContainer: {
    flex: 1,
    paddingBottom: 70,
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
    marginTop: 6,
    height: 65,
    paddingLeft: 20,
    borderBottomWidth: 1,
    borderColor: colors.palette.grey34,
    flexDirection: 'row'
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
    marginTop: 21,
    marginRight: 12,
    alignItems: 'flex-end',
  } as ViewStyle,

  ItemLeftBox: {
    width: 122
  } as ViewStyle,

  ItemRightBox: {
    flex: 1,
    marginRight: 12,
    alignItems: 'flex-end',
  } as ViewStyle,

  ItemRightBoxTitleContainer: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
  } as ViewStyle,

  CommunityCardContainer: {
    flexDirection: 'row',
    marginTop: 7
  } as ViewStyle,

  CommunityCardRITContainer: {
    flexDirection: 'row',
    marginTop: -12,
  } as ViewStyle,

  RITCard: {
    borderColor: colors.palette.grey,
    borderWidth: StyleSheet.hairlineWidth
  } as ViewStyle,

  PlayerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  NoHandText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.palette.white
  } as TextStyle,
  ItemSelfText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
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
    lineHeight: 15,
    color: colors.palette.white,
    marginRight: 13,
    width: 33,
    height: 15,
    borderRadius: 2,
    backgroundColor: colors.palette.black46,
    textAlign: 'center'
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
    textAlign: 'right',
  } as TextStyle,

  EVBorder: {
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginBottom: 4
  } as ViewStyle,

  PointText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.green78
  } as TextStyle,

  MarginTop: {
    marginTop: 18,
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
    position: 'absolute',
  } as ViewStyle,

  HoleCardsContainer: {
    flexDirection: 'row',
    marginTop: 7,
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
    textAlign: 'center',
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
  },

  EVBackground: {
    flexDirection: 'column',
  },
})
