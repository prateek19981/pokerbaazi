import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { BUTTON_SIDE_MARGIN, LEADERBOARD_ICON_POSITION } from '../../components/table-leaderboard-button/table-leaderboard-button.styles'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { Device } from '@utils'
import { colors } from '@theme'
import { BOTTOM_POSITION, BUTTON_SIZE, HORIZONTAL_POSITION, ICON_SIZE } from '../../../poker-table-view-ofc/components'
import { TARGET_DETAILS_OFFSET } from './components/target-details/target-details.styles'
import { TABS_BUTTON_SIZE } from '../../../poker-table-main/poker-table-main.styles'

export const TARGET_HEIGHT = 50 * Device.tableScale
export const TARGET_WIDTH = TARGET_HEIGHT * 3.2
export const TARGET_BORDER_RADIUS = TARGET_HEIGHT / 2

const TARGET_BOTTOM_POSITION = BOTTOM_POSITION[2] * Device.tableScale
const TARGET_RIGHT_POSITION = HORIZONTAL_POSITION[2] * Device.tableScale

export const styles = StyleSheet.create({

  BlockPersonalizedTargets: {
    position: 'absolute',
    top: -Device.tableShift + LEADERBOARD_ICON_POSITION,
    left: BUTTON_SIDE_MARGIN + TARGET_DETAILS_OFFSET,
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD,
    justifyContent: 'center'
  } as ViewStyle,

  BlockPersonalizedTargetsDetails: {
    justifyContent: 'center',
    alignItems: 'center',
    width: TARGET_WIDTH,
    height: TARGET_HEIGHT - TARGET_DETAILS_OFFSET,
    borderRadius: TARGET_BORDER_RADIUS,
    overflow: 'hidden'
  } as ViewStyle,

  AOFBlockPersonalizedTargets: {
    top: -Device.tableShift + LEADERBOARD_ICON_POSITION + TABS_BUTTON_SIZE
  } as ViewStyle,

  PersonalizedTargetsIcon: {
    position: 'absolute',
    height: TARGET_HEIGHT,
    width: TARGET_HEIGHT,
    left: -TARGET_DETAILS_OFFSET,
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD + 1
  } as ImageStyle,

  BlockPersonalizedTargetsOFC: {
    position: 'absolute',
    bottom: TARGET_BOTTOM_POSITION,
    right: TARGET_RIGHT_POSITION,
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD,
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderWidth: 2,
    borderRadius: TARGET_BORDER_RADIUS,
    borderColor: colors.palette.blue48,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Gradient: {
    borderWidth: 0
  } as ViewStyle,

  PersonalizedTargetsOFC: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD,
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderWidth: 2,
    borderRadius: TARGET_BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.transparent,
    backgroundColor: colors.palette.black50
  } as ViewStyle,

  ActivePersonalizedTargetsOFC: {
    width: BUTTON_SIZE - 3,
    height: BUTTON_SIZE - 3
  } as ViewStyle,

  PersonalizedTargetsIconOFC: {
    position: 'absolute',
    height: ICON_SIZE,
    width: ICON_SIZE,
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD
  } as ImageStyle

})
