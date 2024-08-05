import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'
import { DETAILS_OPACITY } from '../../blocks/block-leaderboard/block-leaderboard.style'

export const DIVIDER_GRADIENT = [
  'rgba(255, 255, 255, 0)',
  'rgba(255, 255, 255, 0.12)',
  'rgba(255, 255, 255, 0.8)',
  'rgba(255, 255, 255, 0.12)',
  'rgba(255, 255, 255, 0)'
]

export const MESSAGE_BACKGROUND_GRADIENT = [
  'rgba(255, 255, 255, 0)',
  'rgba(255, 255, 255, 0.12)',
  'rgba(255, 255, 255, 0.3)',
  'rgba(255, 255, 255, 0.8)',
  'rgba(255, 255, 255, 0.3)',
  'rgba(255, 255, 255, 0.12)',
  'rgba(255, 255, 255, 0)',
]


export const TEXT_BACKGROUND = [
  'rgba(0, 0, 0, 0)',
  'rgba(0, 0, 0, 0.32)',
  'rgba(0, 0, 0, 0.48)',
  'rgba(0, 0, 0, 0.32)',
  'rgba(0, 0, 0, 0)',
]

export const MESSAGE_BACKGROUND_WIDTH = Device.tableWidth / 2

export const styles = StyleSheet.create({
  Center: {
    alignItems: 'center',
  },

  CashRoyaleBackground: {
    marginTop: 4 * Device.tableScale,
    height: 16 * Device.tableScale,
    paddingHorizontal: 12 * Device.tableScale,
    borderRadius: 100 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black10,
  },

  HorizontalDivider: {
    width: Device.tableWidth / 2.5,
    height: 1.5,
    opacity: 0.5,
    marginVertical: 1.8 * Device.tableScale,
    zIndex: 2
  },

  VerticalDivider: {
    height: 20 * Device.tableScale,
    width: 1.5,
    opacity: 0.5,
    marginHorizontal: 6 * Device.tableScale,
  },

  RankAndTotalPrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  HiddenContainer: {
    position: 'absolute',
    width: MESSAGE_BACKGROUND_WIDTH,
    overflow: 'hidden',
    height: 26 * Device.tableScale,
    marginTop: 3 * Device.tableScale,
  },

  RankAndTotalPrizeInnerContainer: {
    overflow: 'hidden',
    height: 20 * Device.tableScale,
    justifyContent: 'center',
  },

  Icon: {
    height: 15 * Device.tableScale,
    width: 15 * Device.tableScale,
  },

  RankAndTotalPrizeText: {
    color: colors.palette.greyD9,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    opacity: DETAILS_OPACITY,
    marginLeft: 4 * Device.tableScale,
    fontWeight: '600'
  },

  Rank: {
    color: colors.palette.greyD9,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    opacity: DETAILS_OPACITY
  },

  MessageContainer: {
    position: 'absolute',
    left: MESSAGE_BACKGROUND_WIDTH
  },

  MessageText: {
    fontSize: 11 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  },

  MessageBackground: {
    width: MESSAGE_BACKGROUND_WIDTH,
    height: 25 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
  },

  MessageBackgroundTopDivider: {
    position: 'absolute',
    top: -2,
    width: '100%',
    height: 2,
    opacity: 0.7,
    marginVertical: 2 * Device.tableScale,
  },

  MessageBackgroundBottomDivider: {
    position: 'absolute',
    bottom: -2,
    width: '100%',
    height: 2,
    opacity: 0.7,
    marginVertical: 2 * Device.tableScale,
  },
})
