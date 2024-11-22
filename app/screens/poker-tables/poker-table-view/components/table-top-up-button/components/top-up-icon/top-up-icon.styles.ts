import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BADGE_HEIGHT, PLAYER_WIDTH } from '../../../../blocks/block-player/block-player.styles'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'

export const TOP_UP_WIDTH_HEIGHT = 26 * Device.tableScale
export const TOP_UP_MARGIN = 6 * Device.tableScale

export const styles = StyleSheet.create({
  TableTopUpButton: {
    position: 'absolute',
    bottom: 0,
    height: BADGE_HEIGHT,
    left: -Device.tableShiftHorizontal + Device.screenWidth / 2 - PLAYER_WIDTH / 2 - TOP_UP_WIDTH_HEIGHT - TOP_UP_MARGIN,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_BLOCKS.TOP_UP
  } as ViewStyle,

  TopUpIcon: {
    height: TOP_UP_WIDTH_HEIGHT,
    width: TOP_UP_WIDTH_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ImageStyle,

  TopUpLottie: {
    width: TOP_UP_WIDTH_HEIGHT,
    height: 100 * Device.tableScale,
    position: 'absolute',
    left: 28 * Device.tableScale,
    transform: [{ rotate: '90deg' }]
  } as ViewStyle,

  TopUpIconBorder: {
    position: 'absolute',
    height: TOP_UP_WIDTH_HEIGHT,
    width: TOP_UP_WIDTH_HEIGHT,
    borderWidth: 0.4 * Device.tableScale,
    borderRadius: TOP_UP_WIDTH_HEIGHT / 2,
    borderColor: colors.palette.white
  } as ViewStyle,

  TopUpArrow: {
    position: 'absolute',
    bottom: 0,
    right: -2 * Device.tableScale
  },

  PlusIcon: {
    position: 'absolute',
    bottom: -2 * Device.tableScale,
    right: -3 * Device.tableScale
  },

  TooltipContainer: {
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    elevation: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    position: 'absolute',
    bottom: 30 * Device.tableScale,
    left: 18 * Device.tableScale
  } as ViewStyle,

  Tooltip: {
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    backgroundColor: colors.palette.black181,
    width: 130 * Device.tableScale,
    height: 28 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8 * Device.tableScale
  } as ViewStyle,

  TooltipText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale
  } as TextStyle,

  TooltipTail: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8 * Device.tableScale,
    borderRightWidth: 8 * Device.tableScale,
    borderTopWidth: 12 * Device.tableScale,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderTopColor: colors.palette.black181,
    marginLeft: 110 * Device.tableScale,
    top: -2 * Device.tableScale
  } as ViewStyle
})
