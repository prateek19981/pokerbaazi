import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BADGE_HEIGHT, PLAYER_WIDTH } from '../../poker-table-view/blocks/block-player/block-player.styles'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const MODAL_HEIGHT = 450 * Device.tableScale
const MODAL_WIDTH = 268 * Device.tableScale

export const BAR_WIDTH = 7.2 * Device.tableScale
export const BAR_BORDER_LEFT_WIDTH = 1.1 * Device.tableScale

export const SHIMMER_INITIAL_POSITION = 0
export const SHIMMER_FINAL_POSITION = ((BAR_WIDTH + BAR_BORDER_LEFT_WIDTH) * 10) + Math.abs(SHIMMER_INITIAL_POSITION)
export const SHIMMER_DURATION = 700

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableHeight + Device.tableShift - BADGE_HEIGHT - (2 * Device.tableScale),
    left: -Device.tableShiftHorizontal + (Device.screenWidth / 2) + (PLAYER_WIDTH / 2),
    marginLeft: 3 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: BADGE_HEIGHT,
    justifyContent: 'flex-end',
    alignItems: 'flex-start'
  } as ViewStyle,

  InnerContainer: {
    overflow: 'hidden'
  } as ViewStyle,

  ProgressOuterContainer: {
    flexDirection: 'row',
    height: 6 * Device.tableScale,
    borderWidth: 1.1 * Device.tableScale,
    borderColor: colors.palette.black80,
    borderRadius: 100 * Device.tableScale,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProgressOuterContainerDB: {
    marginTop: 4 * Device.tableScale
  } as ViewStyle,

  ProgressSingleBar: {
    width: BAR_WIDTH,
    height: '100%',
    borderLeftWidth: BAR_BORDER_LEFT_WIDTH,
    backgroundColor: colors.palette.grey303,
    borderLeftColor: colors.palette.black80
  } as ViewStyle,

  ProgressSingleBarNoWidth: {
    borderLeftWidth: 0
  } as ViewStyle,

  HandStrengthText: {
    width: '100%',
    marginTop: 3 * Device.tableScale,
    textAlign: 'left',
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 8.5 * Device.tableScale
  } as TextStyle,

  HighlightContainerStyle: {
    zIndex: 2
  } as ViewStyle,

  HighlightInnerContainerStyle1: {
    backgroundColor: colors.palette.grey249,
    height: '100%',
    width: 10 * Device.tableScale
  } as ViewStyle,

  HighlightInnerContainerStyle2: {
    backgroundColor: colors.palette.transparent,
    height: 0,
    width: 0,
    marginLeft: 0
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
