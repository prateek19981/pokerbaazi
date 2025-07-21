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
    alignItems: 'center'
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    alignItems: 'center'
  } as ViewStyle,

  MDTPrizeIcon: {
    width: 161,
    height: 169
  } as ImageStyle,

  MDTPrizeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: TOURNEY_MODAL_WIDTH,
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  MDTImageBG: {
    height: 0.85 * (TOURNEY_MODAL_WIDTH - 24),
    width: TOURNEY_MODAL_WIDTH - 24,
    marginTop: -16
  } as ImageStyle,

  MDTInnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32
  } as ViewStyle,

  ParentName: {
    fontFamily: fonts.medium,
    color: colors.palette.grey808,
    fontSize: 14,
    marginHorizontal: 8
  } as TextStyle,

  PrizePoolView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8
  } as ViewStyle,

  PrizePoolIcon: {
    height: 36,
    width: 33,
    marginRight: 10
  } as ImageStyle,

  ParentPrizeAdder: {
    width: 24,
    height: 24,
    marginHorizontal: 8,
    tintColor: colors.palette.grey808
  } as ImageStyle,

  RotatedImage: {
    transform: [{ rotate: '180deg' }]
  } as ImageStyle,

  ParentTime: {
    fontFamily: fonts.medium,
    color: colors.palette.grey808,
    fontSize: 12
  } as TextStyle,

  ParentPrize: {
    fontFamily: fonts.bold,
    color: colors.palette.orangeFC,
    fontSize: 44,
    textShadowColor: colors.palette.greenF1F,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4
  } as TextStyle,

  InfoIcon: {
    padding: 6,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },

  InfoContainer: {
    backgroundColor: colors.palette.whiteTransparent,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    padding: 8
  } as ViewStyle,

  BlindLevelText: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7,
    textAlign: 'center'
  } as TextStyle,

  ParentNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16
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
