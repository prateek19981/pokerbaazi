import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { PLAYER_WIDTH } from '../../poker-table-view/blocks/block-player/block-player.styles'

const barWidth = Math.ceil(7 * Device.tableScale)
const barHeight = Math.ceil(3 * Device.tableScale)
const barRadius = Math.ceil(6 * Device.tableScale)
const textHeight = Math.ceil(11 * Device.tableScale)
const barMargin = 2 * Device.tableScale
const MODAL_HEIGHT = 450 * Device.tableScale
const MODAL_WIDTH = 268 * Device.tableScale

const containerHeight = barHeight + textHeight
export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    top: Device.tableHeight + Device.tableShift - containerHeight - (2 * Device.tableScale),
    left: (Device.screenWidth / 2) + (PLAYER_WIDTH / 2),
    marginLeft: 4 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
  } as ViewStyle,

  DoubleContainer: {
    top: Device.tableHeight + Device.tableShift - (2 * containerHeight) - (2 * Device.tableScale),
    gap: 4
  } as ViewStyle,

  HandStrengthContainer: {
    height: containerHeight,
    borderRadius: barRadius,
    overflow: 'hidden',
    justifyContent: 'space-between'
  } as ViewStyle,

  InnerContainer: {
    backgroundColor: colors.palette.gray13
  } as ViewStyle,

  HandStrengthTextContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HandStrengthText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 7 * Device.tableScale,
    textTransform: 'uppercase'
  } as TextStyle,

  MeterContainer: {
    flexDirection: 'row',
    borderRadius: barRadius,
    gap: barMargin
  } as ViewStyle,

  Bars: {
    width: barWidth,
    height: barHeight,
    backgroundColor: colors.palette.grey676
  } as ViewStyle,

  Overlay: {
    position: 'absolute',
    height: Device.screenHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black50,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    // Need to set elevation here,
    // because we have set elevation in block-open-cards and that will cause zIndex to misbehave on android. And modal will open under the table cards.
    elevation: 30
  } as ViewStyle,

  ModalContainer: {
    position: 'absolute',
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale) - (PLAYER_WIDTH / 2),
    left: (Device.screenWidth / 2) - (MODAL_WIDTH / 2) - (PLAYER_WIDTH / 2),
    height: MODAL_HEIGHT,
    width: MODAL_WIDTH,
    backgroundColor: colors.palette.black1C,
    paddingVertical: Device.tableScale,
    borderRadius: 10,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    // Need to set elevation here,
    // because we have set elevation in block-open-cards and that will cause zIndex to misbehave on android. And modal will open under the table cards.
    elevation: 30
  } as ImageStyle,

  Selection: {
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale) - (PLAYER_WIDTH / 2),
    left: (Device.screenWidth / 2) - (MODAL_WIDTH / 2) - (PLAYER_WIDTH / 2) - (2 * Device.tableScale),
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: 40 * Device.tableScale,
    width: MODAL_WIDTH - 20,
    backgroundColor: colors.transparent,
    paddingVertical: 10 * Device.tableScale,
    marginHorizontal: 10 * Device.tableScale,
    borderWidth: Device.tableScale,
    borderColor: colors.palette.orange,
    borderRadius: 4 * Device.tableScale,
    elevation: 30
  } as ViewStyle,

  Board: {
    position: 'absolute',
    top: -8 * Device.tableScale,
    right: 6 * Device.tableScale,
    flexDirection: 'row'
  } as ViewStyle,

  BoardLeft: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 8,
    borderLeftWidth: 8,
    borderTopColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.yellow875,
    borderLeftColor: colors.palette.transparent,
    opacity: 0.15
  } as ViewStyle,

  BoardRight: {
    borderRightWidth: 8,
    borderLeftWidth: 0
  } as ViewStyle,

  BoardText: {
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 8 * Device.tableScale,
    backgroundColor: colors.palette.orange15,
    paddingHorizontal: 4 * Device.tableScale,
    borderBottomLeftRadius: 3 * Device.tableScale,
    borderBottomRightRadius: 3 * Device.tableScale
  } as TextStyle

})
