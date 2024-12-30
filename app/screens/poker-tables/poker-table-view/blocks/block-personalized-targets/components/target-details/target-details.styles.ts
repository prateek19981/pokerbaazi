import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { colors, fonts } from '@theme'
import { TARGET_BORDER_RADIUS, TARGET_HEIGHT, TARGET_WIDTH } from '../../block-personalized-targets.styles'
import { Device } from '@utils'

export const TARGET_DETAILS_OFFSET = 12

export const styles = StyleSheet.create({

  PersonalizedTargetsDetails: {
    position: 'absolute',
    borderRadius: TARGET_BORDER_RADIUS,
    paddingLeft: TARGET_HEIGHT - TARGET_DETAILS_OFFSET / 2,
    height: TARGET_HEIGHT - TARGET_DETAILS_OFFSET,
    width: TARGET_WIDTH,
    justifyContent: 'center',
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD - 1
  } as ViewStyle,

  GradientText: {
    opacity: 0
  } as TextStyle,

  TargetHeader: {
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textTransform: 'uppercase'
  } as TextStyle,

  TargetAction: {
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.whiteT80,
    textTransform: 'capitalize'
  } as TextStyle

})
