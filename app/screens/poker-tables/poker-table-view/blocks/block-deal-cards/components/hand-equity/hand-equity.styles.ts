import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS, Z_INDEX_MODALS } from '../../../../poker-table-view.config'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { PLAYER_WIDTH } from '../../../block-player/block-player.styles'

export const PERCENTAGE_WIDTH = 46 * Device.tableScale
export const ARROW_SIZE = 12
const TOOLTIP_WIDTH = 130 * Device.tableScale
const TOOLTIP_ARROW_OFFSET_RIGHT = 16 * Device.tableScale

export const styles = StyleSheet.create({

  PercentagesContainer: {
    position: 'absolute',
    width: PERCENTAGE_WIDTH,
    zIndex: Z_INDEX_BLOCKS.PERCENTAGE,
    top: 1.5 * Device.tableScale,
    left: 0,
    gap: 2 * Device.tableScale
  } as ViewStyle,

  PercentageContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderRadius: 3 * Device.tableScale,
    backgroundColor: colors.palette.blue113
  } as ViewStyle,

  PercentageTextContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3 * Device.tableScale
  } as ViewStyle,

  Percentage: {
    width: '100%',
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    paddingVertical: Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  DrawingDeadImage: {
    width: 10 * Device.tableScale,
    height: 10 * Device.tableScale,
    marginVertical: 2 * Device.tableScale
  },

  Outs: {
    width: '100%',
    textAlign: 'center',
    fontSize: 9 * Device.tableScale,
    paddingVertical: 2 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  OutsTooltipContainer: {
    position: 'absolute',
    top: Device.tableHeight + Device.tableShift - (2 * Device.tableScale)  - PLAYER_WIDTH + (10 * Device.tableScale),
    left: (Device.screenWidth / 2) - (TOOLTIP_WIDTH / 2),
    width: TOOLTIP_WIDTH,
    zIndex: Z_INDEX_MODALS.OUTS_TOOL_TIP
  } as ViewStyle,

  OutsTooltipArrow: {
    position: 'absolute',
    top: ARROW_SIZE / 2,
    right: TOOLTIP_ARROW_OFFSET_RIGHT,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.tooltipColor,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  OutsTooltipContentContainer: {
    top: ARROW_SIZE,
    borderRadius: 8 * Device.tableScale,
    backgroundColor: colors.tooltipColor,
    paddingVertical: 6 * Device.tableScale,
    paddingHorizontal: 6 * Device.tableScale,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  OutsTooltipText: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as ViewStyle
})
