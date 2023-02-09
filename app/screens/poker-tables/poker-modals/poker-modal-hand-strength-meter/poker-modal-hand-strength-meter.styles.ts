import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { PLAYER_WIDTH } from '../../poker-table-view-new/blocks/block-player/block-player.styles'

const barWidth = Math.ceil(2.5 * Device.tableScale)
const barHeight = Math.ceil(12 * Device.tableScale)
const barRadius = Math.ceil(3 * Device.tableScale)
const textHeight = Math.ceil(15 * Device.tableScale)
const barMargin = 0.8 * Device.tableScale
const MODAL_HEIGHT = 304 * Device.tableScale
const MODAL_WIDTH = 172 * Device.tableScale

const containerHeight = barHeight + textHeight
export const styles = StyleSheet.create({

  Container: {
    top: Device.tableHeight + Device.tableShift - containerHeight - (4 * Device.tableScale),
    left: (Device.screenWidth / 2) + (PLAYER_WIDTH / 2),
    marginLeft: 4 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    justifyContent: 'flex-end',
    height: containerHeight,
    position: 'absolute',
  } as ViewStyle,

  MeterContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ModalContainer: {
    display: 'none',
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale),
    position: 'relative',
    left: (Device.screenWidth / 2) + (PLAYER_WIDTH / 2) - MODAL_WIDTH,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: MODAL_HEIGHT,
    width: MODAL_WIDTH,
    backgroundColor: colors.palette.black1C,
    paddingVertical: Device.tableScale,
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
    position: 'relative',
    zIndex: 11,
    display: 'none',
    height: Device.screenHeight,
    width: Device.screenWidth,
  } as ViewStyle,

  Selection: {
    display: 'none',
    position: 'relative',
    top: Device.tableHeight + Device.tableShift - MODAL_HEIGHT - (4 * Device.tableScale),
    left: (Device.screenWidth / 2) + (PLAYER_WIDTH / 2) - MODAL_WIDTH - (2 * Device.tableScale),
    marginLeft: 4 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: 30 * Device.tableScale,
    width: MODAL_WIDTH,
    backgroundColor: colors.transparent,
    paddingVertical: Device.tableScale,
    borderWidth: Device.tableScale,
    borderColor: colors.palette.orange59,
    borderRadius: 4 * Device.tableScale,
    elevation: 30,
  } as ViewStyle,

  HandStrengthInput: {
    display: 'none',
    color: colors.palette.whiteFF,
    fontFamily: fonts.regular,
    fontSize: 8 * Device.tableScale,
    height: textHeight - 2,
    marginBottom: 2,
    includeFontPadding: false,
    backgroundColor: colors.palette.black35,
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2
  } as TextStyle
})
