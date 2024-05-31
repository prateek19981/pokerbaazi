import { PixelRatio, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { MODAL_WIDTH } from '../poker-tables/poker-table-view-ofc/modals/modal-hand-history-ofc/modal-hand-history-ofc.styles'

const CARD_WIDTH = MODAL_WIDTH / 9
const CARD_HEIGHT = CARD_WIDTH * 1.48
const CARD_MARGIN = 4
const DISCARD_CARD_WIDTH = CARD_WIDTH * 0.7
const DISCARD_CARD_HEIGHT = CARD_HEIGHT * 0.7

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingBottom: 10 * Device.tableScale
  } as ViewStyle,

  ListItemContainer: {
    backgroundColor: colors.palette.greyF2,
    marginTop: 17,
    marginHorizontal: 8,
    borderRadius: 16,
  },

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

  BorderRadius: {
    borderRadius: 0
  },

  GameTypeTag: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingHorizontal: 13 * Device.tableScale,
    paddingVertical: Device.tableScale,
    backgroundColor: colors.palette.blue67,
    borderRadius: 2,
    overflow: 'hidden',
    textTransform: 'uppercase'
  } as TextStyle,

  HeaderIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10 * Device.tableScale,
    marginBottom: 10 * Device.tableScale,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  FantasyBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12 * Device.tableScale,
    marginBottom: 10 * Device.tableScale,
    marginHorizontal: 12 * Device.tableScale,
  } as ViewStyle,

  FlatListContainer: {
    paddingBottom: 20
  } as ViewStyle,

  ItemContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
    borderCurve: 'continuous',
    overflow: 'hidden',
    paddingHorizontal: 15 * Device.tableScale
  } as ViewStyle,

  ItemHeader: {
    flexDirection: 'row',
    minHeight: 35,
    paddingRight: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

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

  ItemHandIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5 * Device.tableScale,
    paddingHorizontal: 10 * Device.tableScale,
  } as ViewStyle,

  TimeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ItemLeftText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
  } as TextStyle,

  HandIdText: {
    fontFamily: fonts.semibold,
  } as TextStyle,

  CopyIcon: {
    marginLeft: 4,
  } as ViewStyle,

  ItemRightText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.gre7A7,
    marginLeft: 4
  } as TextStyle,

  ItemBody: {
    paddingVertical: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  } as ViewStyle,

  CardInfoDescText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    marginTop: 23 * Device.tableScale,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey373,
  } as TextStyle,

  DiscardCardText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    marginTop: 6 * Device.tableScale,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey373,
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12 * Device.tableScale
  } as ViewStyle,

  ProfitLossIconPadding: {
    paddingVertical: 6 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    marginRight: 4 * Device.tableScale
  },

  DataItemValue: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 4 * Device.tableScale,
  } as TextStyle,

  DataItemLabel: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.greyA9A,
    marginTop: 2 * Device.tableScale,
    marginLeft: 4 * Device.tableScale,
  } as TextStyle,

  DataItemIcon: {
    paddingHorizontal: 2 * Device.tableScale
  } as ViewStyle,

  ProfitAmountColor: {
    backgroundColor: colors.palette.green729,
  },

  LossAmountColor: {
    backgroundColor: colors.palette.red00F,
  },

  DiscardCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    padding: 3 * Device.tableScale,
    borderRadius: 3,
    width: DISCARD_CARD_WIDTH * 2.7,
  },

  DiscardCard: {
    height: DISCARD_CARD_HEIGHT,
    width: DISCARD_CARD_WIDTH,
    margin: CARD_MARGIN / 3,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.black00,
    shadowOffset: {
      width: 2,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 7,
    elevation: 2,
    borderColor: colors.palette.greyEE,
    borderWidth: PixelRatio.roundToNearestPixel(1.5),
    borderRadius: 3,
  },

  LeftHandHistoryItemContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap-reverse',
    width: (CARD_WIDTH + CARD_MARGIN) * 4 + 5 * Device.tableScale,
  },

  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginLeft: -5 * Device.tableScale,
    marginTop: -12 * Device.tableScale,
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
    borderRadius: 3
  },

  TopHand: {
    zIndex: 1,
  },

  MiddleHand: {
    zIndex: 2
  },

  BottomHand: {
    zIndex: 3,
  },

  FantasyBadge: {
    width: CARD_WIDTH * 2 - CARD_MARGIN * 2,
    aspectRatio: 3.25,
  }

})
