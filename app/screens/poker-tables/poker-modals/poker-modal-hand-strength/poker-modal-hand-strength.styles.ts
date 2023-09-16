import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { PLAYER_WIDTH } from '../../poker-table-view/blocks/block-player/block-player.styles'

const barWidth = Math.ceil(2.5 * Device.tableScale)
const barHeight = Math.ceil(12 * Device.tableScale)
const barRadius = Math.ceil(3 * Device.tableScale)
const textHeight = Math.ceil(20 * Device.tableScale)
const barMargin = 0.8 * Device.tableScale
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
    justifyContent: 'flex-end',
    height: containerHeight,
  } as ViewStyle,

  HandStrengthTextContainer: {
    height: textHeight - 4,
    top: 2,
    marginBottom: 2,
    backgroundColor: colors.palette.black35,
    borderRadius: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  } as ViewStyle,

  HandStrengthText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 10 * Device.tableScale,
  } as TextStyle,

  MeterContainer: {
    flexDirection: 'row',
    borderWidth: 0,
    borderColor: colors.palette.orange,
    borderRadius: 2,
    padding: 2
  } as ViewStyle,

  Bars: {
    width: barWidth,
    height: barHeight,
    borderRadius: barRadius,
    marginRight: barMargin,
    backgroundColor: colors.palette.grey557
  } as ViewStyle,

  Overlay: {
    position: 'absolute',
    height: Device.screenHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black50,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    // Need to set elevation here,
    // because we have set elevation in block-open-cards and that will cause zIndex to misbehave on android. And modal will open under the table cards.
    elevation: 30,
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
    elevation: 30,
  } as ViewStyle,

  Selection: {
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
})
