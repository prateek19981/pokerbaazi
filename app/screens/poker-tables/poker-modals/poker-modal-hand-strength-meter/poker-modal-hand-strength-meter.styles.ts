import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { PLAYER_WIDTH } from '../../poker-table-view/blocks/block-player/block-player.styles'

const barWidth = Math.ceil(2.5 * Device.tableScale)
const barHeight = Math.ceil(12 * Device.tableScale)
const barRadius = Math.ceil(3 * Device.tableScale)
const textHeight = Math.ceil(15 * Device.tableScale)
const barMargin = 0.8 * Device.tableScale
const MODAL_HEIGHT = 450 * Device.tableScale
const MODAL_WIDTH = 268 * Device.tableScale

const containerHeight = barHeight + textHeight
export const styles = StyleSheet.create({

  Container: {
    display: 'none',
    top: Device.tableHeight + Device.tableShift - containerHeight - (2 * Device.tableScale),
    left: (Device.screenWidth / 2) + (PLAYER_WIDTH / 2),
    marginLeft: 4 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    justifyContent: 'flex-end',
    height: containerHeight,
  } as ViewStyle,

  MeterContainer: {
    flexDirection: 'row',
    borderWidth: 0,
    borderColor: colors.palette.orange,
    borderRadius: 2,
    padding: 2
  } as ViewStyle,

  ModalContainer: {
    display: 'none',
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale) - (PLAYER_WIDTH / 2),
    position: 'relative',
    left: (Device.screenWidth / 2) - (MODAL_WIDTH / 2) - (PLAYER_WIDTH / 2),
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: MODAL_HEIGHT,
    width: MODAL_WIDTH,
    backgroundColor: colors.palette.black1C,
    paddingVertical: Device.tableScale,
    borderRadius: 10,
    borderColor: colors.palette.transparent,
    // Need to set elevation here,
    // because we have set elevation in block-open-cards and that will cause zIndex to misbehave on android. And modal will open under the table cards.
    elevation: 30,
  } as ViewStyle,

  Bars: {
    width: barWidth,
    height: barHeight,
    borderRadius: barRadius,
    marginRight: barMargin,
    backgroundColor: colors.palette.grey557
  } as ViewStyle,

  Overlay: {
    display: 'none',
    position: 'absolute',
    zIndex: 10,
    height: Device.screenHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black50
  } as ViewStyle,

  Selection: {
    display: 'none',
    position: 'relative',
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale) - (PLAYER_WIDTH / 2),
    left: (Device.screenWidth / 2) - (MODAL_WIDTH / 2) - (PLAYER_WIDTH / 2) - (2 * Device.tableScale),
    marginLeft: 4 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: 40 * Device.tableScale,
    width: MODAL_WIDTH,
    backgroundColor: colors.transparent,
    paddingVertical: 10 * Device.tableScale,
    borderWidth: Device.tableScale,
    borderColor: colors.palette.orange59,
    borderRadius: 4 * Device.tableScale,
    elevation: 30,
  } as ViewStyle,

  HandStrengthInput: {
    display: 'none',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    height: textHeight - 2,
    marginBottom: 2,
    includeFontPadding: false,
    backgroundColor: colors.palette.black35,
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2
  } as TextStyle,

  ArrowRankingContainer: {
    position: 'absolute',
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale) - (PLAYER_WIDTH / 2),
    right: Device.isIOS ? -8 * Device.tableScale : -10 * Device.tableScale,
    zIndex: 17
  } as ViewStyle,

  ArrowRanking: {
    height: Device.screenHeight / 1.9,
    width: 2 * Device.screenWidth,
  },

  Highlighter: {
    width: 100 * Device.tableScale,
    height: 8,
  },

  HandRankingTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    alignSelf: 'center'
  },

  HandRankingText: {
    color: colors.palette.orange951,
    fontSize: 13,
    fontFamily: fonts.medium,
  },

  HandRankingSequence: {
    color: colors.palette.orange951,
    fontSize: 13,
    fontFamily: fonts.medium
  }
})
