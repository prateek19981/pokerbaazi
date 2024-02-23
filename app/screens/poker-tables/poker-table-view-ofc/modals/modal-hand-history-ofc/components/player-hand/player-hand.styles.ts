import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { MODAL_WIDTH } from '../../modal-hand-history-ofc.styles'
import { colors, fonts } from '@theme'

export const HAND_RANK_POINT_GRADIENT_COLORS = [colors.palette.black00, colors.palette.black75, colors.palette.black50, colors.palette.transparent]
const CARD_WIDTH = MODAL_WIDTH / 8.5
const CARD_HEIGHT = CARD_WIDTH * 1.48
const CARD_MARGIN = 3
const DISCARD_CARD_WIDTH = CARD_WIDTH * 0.7
const DISCARD_CARD_HEIGHT = CARD_HEIGHT * 0.7
const PLAYER_WIDTH = (DISCARD_CARD_WIDTH + CARD_MARGIN) * 2

const FOUL_WIDTH = CARD_WIDTH * 5.35
const FOUL_HEIGHT = CARD_WIDTH * 4.6

export const styles = StyleSheet.create({

  HandHistoryItem: {
    paddingBottom: 16,
    paddingTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey34,
  },

  HandHistoryUserItem: {
    marginLeft: 20,
    marginRight: 50,
    marginBottom: 30,
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  HandHistoryContainerItem: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'flex-end',
  } as ViewStyle,

  LeftHandHistoryItemContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap-reverse',
    width: (CARD_WIDTH + CARD_MARGIN) * 5 + 5,
    height: (CARD_HEIGHT + CARD_MARGIN) * 3,
  },
  RightHandHistoryItemContainer: {
    width: PLAYER_WIDTH + 6,
    justifyContent: 'space-evenly',
  },

  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    margin: CARD_MARGIN / 2,
  },

  TotalPoints: {
    fontFamily: fonts.medium,
    fontSize: 16,
    position: 'absolute',
    top: -24,
    color: colors.palette.yellowF7
  } as TextStyle,

  HandPointText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.yellowF7
  } as TextStyle,

  HandPointTextNegative: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.palette.red43B
  } as TextStyle,

  FantasyBadge: {
    position: 'absolute',
    right: 10,
    top: CARD_HEIGHT / 2,
    width: CARD_WIDTH * 2 - CARD_MARGIN * 2,
    aspectRatio: 3.25,
  },

  HandPointContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT * 0.45,
    position: 'absolute',
    left: CARD_MARGIN / 2,
    justifyContent: 'center',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    paddingLeft: 4,
  },

  BadgeUsername: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  ProfitLossText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    marginLeft: 10,
    color: colors.palette.yellowF7,
  } as TextStyle,

  LossText: {
    color: colors.palette.red43B,
  } as TextStyle,

  DiscardCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: colors.palette.black,
    opacity: 0.4,
    padding: 3,
    borderRadius: 3,
  },

  DiscardCard: {
    width: DISCARD_CARD_WIDTH,
    height: DISCARD_CARD_HEIGHT,
    margin: CARD_MARGIN / 2,
  },

  TopHandPointContainer: {
    bottom: (CARD_HEIGHT + CARD_MARGIN) * 2,
    width: CARD_WIDTH * 3,
  },

  MiddleHandPointContainer: {
    bottom: (CARD_HEIGHT + CARD_MARGIN * 1.5),
    width: CARD_WIDTH * 5,
  },

  BottomHandPointContainer: {
    bottom: CARD_MARGIN / 2,
    width: CARD_WIDTH * 5,
  },

  FoulStyle: {
    position: 'absolute',
    alignSelf: 'center',
    height: FOUL_HEIGHT,
    width: FOUL_WIDTH,
  }
})
