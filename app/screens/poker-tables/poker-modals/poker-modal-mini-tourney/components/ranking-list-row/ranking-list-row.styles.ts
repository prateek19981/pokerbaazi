import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 46
const BADGE_HEIGHT = ITEM_HEIGHT - 6

export const styles = StyleSheet.create({

  RankLabel: {
    flex: 0.15,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  TableLabel: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableLabelHitSlop: {
    top: 10,
    left: 10,
    bottom: 10,
    right: 10,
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
    transform: [{ rotate: '180deg' }],
  } as ViewStyle,

  HighlightText: {
    // color: colors.palette.yellow85
  } as TextStyle,

  BountyLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  UsernameLabel: {
    flex: 0.52,
    fontSize: 12,
    paddingHorizontal: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  UsernameLabelMoreFlex: {
    flex: 0.6,
  } as TextStyle,

  UsernameLabelLessFlex: {
    flex: 0.5,
  } as TextStyle,

  WalletLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'left',
  } as TextStyle,

  AmountBB: {
    fontSize: 9,
    color: colors.palette.yellow6D6,
  } as TextStyle,

  BustedLabel: {
    flex: 0.25,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.redE85,
    textAlign: 'left',
  } as TextStyle,

  PrizeLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  PrizeLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.30,
  } as ViewStyle,

  SubContainer: {
    width: MODAL_WIDTH,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: ITEM_HEIGHT,
    borderTopWidth: 0.5,
    borderTopColor: colors.palette.grey34,
  } as ViewStyle,

  SubContainerSelf: {
    backgroundColor: colors.palette.blueAFF,
  } as ViewStyle,

  SubContainerDisabled: {
    opacity: 0.6
  } as ViewStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  Badge: {
    position: 'absolute',
    width: 4,
    height: BADGE_HEIGHT,
    top: (ITEM_HEIGHT - BADGE_HEIGHT) / 2,
    left: 0,
    backgroundColor: colors.palette.green11B,
  } as ViewStyle,

  BustedBadge: {
    backgroundColor: colors.palette.redE85,
  } as ViewStyle,
})
