import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { TOURNEY_MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40

const RANK_WIDTH = 100
const PRIZE_WIDTH = 150

export const styles = StyleSheet.create({
  CardWrapper: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    alignItems: 'center',
    marginLeft: (TOURNEY_MODAL_WIDTH - RANK_WIDTH - PRIZE_WIDTH) / 2
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    alignItems: 'center',
    paddingLeft: (TOURNEY_MODAL_WIDTH - RANK_WIDTH - PRIZE_WIDTH) / 2
  } as ViewStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6
  } as ImageStyle,

  TableDetailsRank: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'left'
  } as TextStyle,

  RankContainer: {
    width: RANK_WIDTH,
    paddingLeft: 16
    // backgroundColor: 'red'
  } as ViewStyle,

  PrizeContainer: {
    paddingLeft: 16,
    width: PRIZE_WIDTH,
    flexDirection: 'row'
    // backgroundColor: 'green'
  } as ViewStyle,

  TableDetailsRankHeader: {
    fontSize: 11,
    width: RANK_WIDTH,
    paddingLeft: 16,
    fontFamily: fonts.medium,
    color: colors.palette.greyb3
  } as TextStyle,

  TableDetailsPrizeHeader: {
    fontSize: 11,
    width: PRIZE_WIDTH,
    paddingLeft: 16,
    fontFamily: fonts.medium,
    color: colors.palette.greyb3
  } as TextStyle,

  TableDetailsPrize: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  H30: {
    height: 30
  } as ViewStyle,

  EmptyListContainer: {
    width: TOURNEY_MODAL_WIDTH,
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100
  } as ViewStyle,

  EmptyListText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.greyC1
  } as TextStyle,

  ListContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30
  } as ViewStyle,

  ItemSeparator: {
    backgroundColor: colors.palette.white008,
    height: 1,
    width: TOURNEY_MODAL_WIDTH - 24,
    marginLeft: 12
  } as ViewStyle
})
