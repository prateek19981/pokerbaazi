import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

const ITEM_HEIGHT = 44
const BUY_IN_WIDTH = 66
const WINNINGS_WIDTH = 80

export const styles = StyleSheet.create({
  Container: {
    padding: 16
  } as ViewStyle,

  HeadingText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyF2
  } as TextStyle,

  ActivePlayersList: {
    marginTop: 16,
    height: '100%'
  } as ViewStyle,

  ListContentContainer: {
    backgroundColor: colors.palette.black252,
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  ActivePlayersListHeaderContainer: {
    height: ITEM_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  ListSeparator: {
    backgroundColor: colors.palette.white14,
    height: 1
  } as ViewStyle,

  ActivePlayersListItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: ITEM_HEIGHT
  } as ViewStyle,

  AvatarIcon: {
    height: 35,
    width: 35
  },

  ActivePlayerNameAndBuyIn: {
    marginLeft: 10
  } as ViewStyle,

  HeaderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.greyB38
  } as TextStyle,

  PlayerText: {
    flex: 1,
    textAlign: 'left'
  } as TextStyle,

  BuyinText: {
    width: BUY_IN_WIDTH,
    textAlign: 'right'
  } as TextStyle,

  WinningsText: {
    width: WINNINGS_WIDTH,
    textAlign: 'right'
  } as TextStyle,

  ContentText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  BBStack: {
    fontSize: 10
  },

  ActivePlayerName: {
    textAlign: 'left',
    flex: 1
  } as TextStyle,

  ActivePlayerBuyInAmt: {
    textAlign: 'right',
    width: BUY_IN_WIDTH
  } as TextStyle,

  ActivePlayerWinningsBB: {
    textAlign: 'right',
    width: WINNINGS_WIDTH
  } as TextStyle,

  FlexRow: {
    flexDirection: 'row'
  } as ViewStyle,

  NameAndYouContainer: {
    flexDirection: 'row',
    height: 15
  } as ViewStyle,

  YouTextContainer: {
    height: 15,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: colors.palette.grey9D66,
    marginLeft: 4,
    alignSelf: 'flex-start'
  } as ViewStyle,

  YouText: {
    fontSize: 9,
    fontFamily: fonts.medium,
    color: colors.palette.greyE6E
  } as TextStyle,

  BuyInContainer: {
    flexDirection: 'row',
    marginTop: 4
  } as ViewStyle,

  ActivePlayerBuyInText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyFCC
  } as TextStyle,

  SelfBuyInAmount: {
    fontFamily: fonts.semibold,
    color: colors.palette.orange
  } as TextStyle,

  SelfPlayerText: {
    color: colors.palette.orange
  } as TextStyle

})
