import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { TOURNEY_MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40
const BADGE_HEIGHT = ITEM_HEIGHT - 6

export const RANK_WIDTH = 44
export const CHIP_STACK_WIDTH = 64
export const TABLE_WIDTH = 54
export const ELIMINATED_PRIZE_WIDTH = CHIP_STACK_WIDTH + TABLE_WIDTH

export const styles = StyleSheet.create({
  RankLabel: {
    width: RANK_WIDTH,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  TableLabel: {
    width: TABLE_WIDTH,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  TableLabelHidden: {
    opacity: 0
  } as ViewStyle,

  TableLabelHitSlop: {
    top: 10,
    left: 10,
    bottom: 10,
    right: 10
  },

  TableImageStyle: {
    width: 45,
    height: 23,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  IconBack: {
    height: 16,
    width: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  BountyLabel: {
    width: CHIP_STACK_WIDTH,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  HighlightText: {
    color: colors.palette.yellowF7
  } as TextStyle,

  UsernameLabelContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingLeft: 6,
    paddingRight: 10,
    alignItems: 'center'
  } as ViewStyle,

  UsernameLabel: {
    flexShrink: 1,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  ReEntryContainer: {
    marginLeft: 6,
    height: 16,
    width: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green0F,
    borderWidth: 1,
    borderColor: colors.palette.green4E
  } as ViewStyle,

  ReEntryText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  WalletLabel: {
    width: CHIP_STACK_WIDTH,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'left'
  } as TextStyle,

  AmountBB: {
    fontSize: 9,
    color: colors.palette.yellow6D6
  } as TextStyle,

  BustedLabel: {
    width: ELIMINATED_PRIZE_WIDTH,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.redE85,
    textAlign: 'left'
  } as TextStyle,

  PrizeLabel: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'left'
  } as TextStyle,

  PrizeLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: ELIMINATED_PRIZE_WIDTH
  } as ViewStyle,

  SubContainer: {
    width: TOURNEY_MODAL_WIDTH,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: ITEM_HEIGHT
  } as ViewStyle,

  SubContainerSelf: {
    backgroundColor: colors.palette.blue322
  } as ViewStyle,

  SubContainerDisabled: {
    opacity: 0.6
  } as ViewStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6
  } as ImageStyle,

  Badge: {
    position: 'absolute',
    width: 4,
    height: BADGE_HEIGHT,
    top: (ITEM_HEIGHT - BADGE_HEIGHT) / 2,
    left: 0,
    backgroundColor: colors.palette.green11B
  } as ViewStyle,

  BustedBadge: {
    backgroundColor: colors.palette.redE85
  } as ViewStyle,

  ItemSeparator: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: colors.palette.white008,
    height: 1,
    width: TOURNEY_MODAL_WIDTH - 24,
    marginLeft: 12
  } as ViewStyle,

  BubbleBadge: {
    height: 16,
    width: 16
  } as ImageStyle
})
