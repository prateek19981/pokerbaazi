import { PixelRatio, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { MODAL_WIDTH } from '../poker-tables/poker-table-view-ofc/modals/modal-hand-history-ofc/modal-hand-history-ofc.styles'

const CARD_WIDTH = MODAL_WIDTH / 9
const CARD_HEIGHT = CARD_WIDTH * 1.48
const CARD_MARGIN = 5
const DISCARD_CARD_WIDTH = CARD_WIDTH * 0.7
const DISCARD_CARD_HEIGHT = CARD_HEIGHT * 0.7
const PLAYER_WIDTH = (DISCARD_CARD_WIDTH + CARD_MARGIN) * 2

const FOUL_WIDTH = CARD_WIDTH * 5.7
const FOUL_HEIGHT = CARD_WIDTH * 4.8

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1
  } as ViewStyle,

  ItemContainer: {
    flex: 1,
    backgroundColor: isDark ? colors.headerColor : colors.cardViewBackgroundColor,
    paddingBottom: 25 * Device.tableScale
  } as ViewStyle,

  ItemHeader: {
    flexDirection: 'row',
    minHeight: 35,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10 * Device.tableScale,
    marginBottom: 4 * Device.tableScale
  } as ViewStyle,

  ContentContainerStyle: {
    paddingHorizontal: 12 * Device.tableScale,
  },

  ItemLeftText: {
    fontSize: 11,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
  } as TextStyle,

  HandIdText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  ItemRightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 4
  } as TextStyle,

  CardInfoDescText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 15,
    color: colors.palette.black00,
    textAlign: 'center'
  } as TextStyle,

  DataItemValue: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 4 * Device.tableScale,
  } as TextStyle,

  DataItemLabel: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyA9A,
    marginTop: 4 * Device.tableScale,
    marginLeft: 4 * Device.tableScale,
  } as TextStyle,

  DividerContainer: {
    overflow: 'hidden',
    height: 2,
    marginVertical: 3,
  },

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 1.5,
    margin: -1,
    marginBottom: 0,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyBEB,
  },

  TimeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  JustifyContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10 * Device.tableScale
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ProfitLossIconPadding: {
    paddingVertical: 6 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    marginRight: 4 * Device.tableScale
  },

  ProfitAmountColor: {
    backgroundColor: colors.palette.green729,
  },

  LossAmountColor: {
    backgroundColor: colors.palette.red00F,
  },

  DataItemIcon: {
    paddingHorizontal: 2 * Device.tableScale
  } as ViewStyle,

  Username: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.palette.grey373
  },

  HandHistoryContainerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginVertical: 8 * Device.tableScale
  } as ViewStyle,

  LeftHandHistoryItemContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap-reverse',
    width: (CARD_WIDTH + CARD_MARGIN) * 5 + 5,
    height: (CARD_HEIGHT + CARD_MARGIN) * 3,
  },

  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    margin: CARD_MARGIN / 2,
    shadowColor: colors.palette.black00,
    backgroundColor: colors.palette.white,
    shadowOffset: {
      width: 2,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 7,
    elevation: 2,
    borderColor: colors.palette.greyEE,
    borderWidth: PixelRatio.roundToNearestPixel(1.5),
  },

  TotalPoints: {
    fontFamily: fonts.bold,
    fontSize: 12,
    position: 'absolute',
    top: -24,
    color: colors.palette.green0F
  } as TextStyle,

  HandPointText: {
    width: CARD_WIDTH * 2.5 + 5 * Device.tableScale,
    fontSize: 10,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    position: 'absolute',
    left: CARD_MARGIN / 2,
    justifyContent: 'center',
    paddingLeft: 4 * Device.tableScale,
    paddingVertical: 2 * Device.tableScale,
    backgroundColor: colors.palette.green0F,
    borderRadius: 2,
    overflow: 'hidden'
  } as TextStyle,

  FantasyBadge: {
    position: 'absolute',
    right: 10,
    top: CARD_HEIGHT / 2,
    width: CARD_WIDTH * 2 - CARD_MARGIN * 2,
    aspectRatio: 3.25,
  },

  LossText: {
    color: colors.palette.redA80,
  } as TextStyle,

  DiscardCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    padding: 3 * Device.tableScale,
    borderRadius: 3,
    width: DISCARD_CARD_WIDTH * 2.7,
  },

  DiscardCard: {
    width: DISCARD_CARD_WIDTH,
    height: DISCARD_CARD_HEIGHT,
    margin: CARD_MARGIN / 2,
    shadowColor: colors.palette.black00,
    backgroundColor: colors.palette.white,
    shadowOffset: {
      width: 2,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 7,
    elevation: 2,
    borderColor: colors.palette.greyEE,
    borderWidth: PixelRatio.roundToNearestPixel(1.5),
  },

  FoulStyle: {
    position: 'absolute',
    alignSelf: 'center',
    height: FOUL_HEIGHT,
    width: FOUL_WIDTH,
    opacity: 0.8
  },

  TopHandPointContainer: {
    bottom: (CARD_HEIGHT + CARD_MARGIN) * 2.05,
  },

  MiddleHandPointContainer: {
    bottom: (CARD_HEIGHT + CARD_MARGIN * 1.5),
  },

  BottomHandPointContainer: {
    bottom: CARD_MARGIN / 2.05,
  },

})
