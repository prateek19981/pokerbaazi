import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, pokerTableColors } from '@theme'
import { TOURNEY_MODAL_WIDTH } from '../../../constants'
import { Device } from '@baazi-games/rn-utils-device'
import { ELIMINATED_PRIZE_WIDTH, ITEM_HEIGHT, RANK_WIDTH } from '../ranking-list-row/ranking-list-row.styles'

const POINTER_LOTTIE_SIZE = 36

export const styles = StyleSheet.create({
  ListHeader: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: TOURNEY_MODAL_WIDTH
  } as ViewStyle,

  RankHeader: {
    width: RANK_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.greyb3,
    textAlign: 'center'
  } as TextStyle,

  NameHeader: {
    flex: 1,
    paddingLeft: 6,
    justifyContent: 'center',
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.greyb3
  } as TextStyle,

  ChipHeader: {
    width: ELIMINATED_PRIZE_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.greyb3,
    textAlign: 'left'
  } as TextStyle,

  HeaderText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white
  } as TextStyle,

  BountyHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'

  } as ViewStyle,

  ListContainer: {
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: ITEM_HEIGHT * 2
  } as ViewStyle,

  ListFooter: {
    height: 100,
    backgroundColor: colors.palette.black2F
  } as ViewStyle,

  RankLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  TableLabel: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TableLabelHitSlop: {
    top: 10,
    left: 10,
    bottom: 10,
    right: 10
  },

  TableImageStyle: {
    width: 30,
    height: 30
  } as ImageStyle,

  HighlightText: {
    color: colors.palette.yellow85
  } as TextStyle,

  BountyLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  UsernameLabel: {
    flex: 0.45,
    fontSize: 12,
    paddingLeft: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  WalletLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
    backgroundColor: colors.palette.black2F
  } as ViewStyle,

  TACenter: {
    textAlign: 'center'
  } as ViewStyle,

  EmptyListContainer: {
    width: TOURNEY_MODAL_WIDTH,
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50
  } as ViewStyle,

  StickyContainer: {
    position: 'absolute',
    flex: 1,
    width: '100%',
    left: 0,
    bottom: 0,
    backgroundColor: colors.palette.blue322,
    paddingBottom: Device.insetBottom ? Device.insetBottom : 10
  } as ViewStyle,

  ScrollToButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    height: 44,
    width: 44,
    borderRadius: 22,
    backgroundColor: pokerTableColors.sideDrawerBackgroundColorV2,
    borderWidth: 1,
    borderColor: colors.palette.white008,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  IconBack: {
    height: '100%',
    width: '100%',
    transform: [{ rotate: '90deg' }],
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SelfPointerLottieContainer: {
    position: 'absolute',
    bottom: (Device.insetBottom ? Device.insetBottom : 10) + ITEM_HEIGHT + 4,
    left: 10,
    width: 240,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.black75,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 21
  } as ViewStyle,

  SelfPointerLottie: {
    width: POINTER_LOTTIE_SIZE,
    height: POINTER_LOTTIE_SIZE,
    transform: [{ scale: 2 }, { rotate: '180deg' }]
  },

  TipText: {
    flex: 1,
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 11
  } as TextStyle
})
