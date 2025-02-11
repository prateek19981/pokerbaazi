import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { LEADERBOARD_ICON_POSITION } from '../../components/table-leaderboard-button/table-leaderboard-button.styles'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { Device } from '@utils'
import { POWER_UP_DETAILS_OFFSET } from './components/power-up-details/power-up-details.styles'
import { colors } from '@theme'

export const POWER_UP_HEIGHT = 44 * Device.tableScale
export const POWER_UP_WIDTH = POWER_UP_HEIGHT * 2.75
export const POWER_UP_BORDER_RADIUS = POWER_UP_HEIGHT / 2

export const styles = StyleSheet.create({

  BlockAllInClub: {
    position: 'absolute',
    top: -Device.tableShift + LEADERBOARD_ICON_POSITION,
    left: POWER_UP_DETAILS_OFFSET - Device.tableShiftHorizontal
  } as ViewStyle,

  BlockAllInClubOFC: {
    position: 'absolute',
    justifyContent: 'center',
    bottom: 50 * Device.tableScale,
    left: (Device.screenWidth - POWER_UP_WIDTH) / 2
  } as ViewStyle,

  BlockAllInClubDetails: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    left: 0,
    width: POWER_UP_WIDTH,
    height: POWER_UP_HEIGHT,
    borderRadius: POWER_UP_BORDER_RADIUS,
    overflow: 'hidden',
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD - 1
  } as ViewStyle,

  AOFBlockAllInClub: {
    top: -Device.tableShift + LEADERBOARD_ICON_POSITION + POWER_UP_HEIGHT
  } as ViewStyle,

  PowerUpIconContainer: {
    position: 'absolute',
    height: POWER_UP_HEIGHT,
    width: POWER_UP_HEIGHT,
    borderRadius: POWER_UP_BORDER_RADIUS,
    justifyContent: 'center',
    backgroundColor: colors.palette.black100B,
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD + 1
  } as ViewStyle,

  PowerUpIcon: {
    height: 18 * Device.tableScale,
    width: 18 * Device.tableScale
  } as ImageStyle

})
