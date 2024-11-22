import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

const BUY_IN_WIDTH = 90
const WINNINGS_WIDTH = 90
const DEFINED_SPACING = 16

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
    marginTop: DEFINED_SPACING,
    borderRadius: DEFINED_SPACING,
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  ListContentContainer: {
    backgroundColor: colors.palette.black252,
    borderRadius: DEFINED_SPACING,
    overflow: 'hidden',
    paddingBottom: 3
  } as ViewStyle,

  ActivePlayersListHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10
  } as ViewStyle,

  ListSeparator: {
    backgroundColor: colors.palette.white14,
    height: 0.5,
    marginHorizontal: 12
  } as ViewStyle,

  ActivePlayersListAndOffloadContainer: {
    padding: 12
  } as ViewStyle,

  ActivePlayersListItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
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

  ContentText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  ActivePlayerName: {
    textAlign: 'left',
    flex: 1
  } as TextStyle,

  ActivePlayerBuyInAmt: {
    textAlign: 'center',
    width: BUY_IN_WIDTH
  } as TextStyle,

  ActivePlayerWinningsBB: {
    textAlign: 'right',
    width: WINNINGS_WIDTH
  } as TextStyle,

  SelfPlayerText: {
    fontFamily: fonts.semibold,
    color: colors.palette.orange
  } as TextStyle,

  OffloadedText: {
    fontSize: 8,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    alignSelf: 'flex-end',
    marginTop: 4
  }
})
