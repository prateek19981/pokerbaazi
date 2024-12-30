import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { BOTTOM_POSITION } from '../../../../../poker-table-view-ofc/components'

const TARGET_TOOLTIP_BOTTOM_POSITION = BOTTOM_POSITION[2] * Device.tableScale + 18
const TARGET_TOOLTIP_HEIGHT = 40
const TARGET_TOOLTIP_WIDTH = 120

export const styles = StyleSheet.create({

  ContainerPersonalizedTargetsOFC: {
    position: 'absolute',
    bottom: TARGET_TOOLTIP_BOTTOM_POSITION,
    justifyContent: 'center',
    alignItems: 'center',
    transformOrigin: 'bottom',
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD
  } as ViewStyle,

  BlockPersonalizedTargetsOFC: {
    borderRadius: 4,
    height: TARGET_TOOLTIP_HEIGHT,
    width: TARGET_TOOLTIP_WIDTH,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PersonalizedTargetsDetailsOFC: {
    borderRadius: 4,
    height: TARGET_TOOLTIP_HEIGHT - 2,
    width: TARGET_TOOLTIP_WIDTH - 2,
    justifyContent: 'center',
    paddingHorizontal: 6,
    backgroundColor: colors.palette.yellow500
  } as ViewStyle,

  TargetHeader: {
    fontSize: 12 * Device.tableScale,
    lineHeight: 15 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.yellow87F,
    textTransform: 'uppercase'
  } as TextStyle,

  TargetAction: {
    fontFamily: fonts.medium,
    textTransform: 'capitalize'
  } as TextStyle,

  Triangle: {
    position: 'absolute',
    bottom: -8,
    right: 52,
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderTopWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 0,
    borderLeftWidth: 8,
    borderTopColor: colors.palette.yellow87F,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent
  } as ViewStyle,

  SmallTriangle: {
    bottom: -6,
    right: 54,
    borderTopWidth: 6,
    borderRightWidth: 6,
    borderLeftWidth: 6,
    borderTopColor: colors.palette.yellow500
  } as ViewStyle

})
