import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { BADGE_HEIGHT, PLAYER_WIDTH } from '../block-player/block-player.styles'
import { TOP_UP_MARGIN, TOP_UP_SIZE } from '../../components/table-top-up-button/table-top-up-button.styles'

const EXTRA_TIME_ICON_SIZE = 26 * Device.tableScale
const EXTRA_TIME_ICON_MARGIN = TOP_UP_MARGIN + TOP_UP_SIZE + (8 * Device.tableScale)
const TURN_EXTRA_TIME_WIDTH = 52 * Device.tableScale
const TURN_EXTRA_TIME_HEIGHT = 28 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    bottom: 2,
    left: -Device.tableShiftHorizontal + (Device.screenWidth / 2) - (PLAYER_WIDTH / 2) - EXTRA_TIME_ICON_SIZE - EXTRA_TIME_ICON_MARGIN,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
  } as ViewStyle,

  TooltipContainer: {
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    elevation: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    position: 'absolute',
    bottom: 60 * Device.tableScale,
    left: 15 * Device.tableScale,
  } as ViewStyle,

  Tooltip: {
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    backgroundColor: colors.palette.black181,
    maxWidth: 150 * Device.tableScale,
    padding: 4 * Device.tableScale,
    borderRadius: 6
  } as ViewStyle,

  TooltipText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
  } as TextStyle,

  TooltipTail: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 12,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderTopColor: colors.palette.black181,
    marginLeft: 80 * Device.tableScale,
  } as ViewStyle,

  PreflopExtraTimeContainer: {
    position: 'absolute',
    bottom: 5 + EXTRA_TIME_ICON_SIZE,
    left: -Device.tableShiftHorizontal + (Device.screenWidth / 2) - (PLAYER_WIDTH / 2) - 1.5 * EXTRA_TIME_ICON_SIZE - EXTRA_TIME_ICON_MARGIN,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
  } as ViewStyle,

  PreflopExtraTime: {
    width: TURN_EXTRA_TIME_WIDTH,
    height: TURN_EXTRA_TIME_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12 * Device.tableScale,
  } as ImageStyle,

  PreflopExtraTimeText: {
    bottom: 2.5 * Device.tableScale,
    color: colors.palette.white,
    fontSize: 14 * Device.tableScale,
    fontFamily: fonts.bold,
    textAlign: 'center',
    textAlignVertical: 'center'
  } as TextStyle,

  PreflopExtraTimePressedText: {
    bottom: 1.5 * Device.tableScale,
  } as TextStyle,

  Icon: {
    height: EXTRA_TIME_ICON_SIZE,
    width: EXTRA_TIME_ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  Text: {
    top: 2 * Device.tableScale,
    padding: 0,
    color: colors.palette.black,
    includeFontPadding: false,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    textAlignVertical: 'center'
  } as TextStyle,

})
