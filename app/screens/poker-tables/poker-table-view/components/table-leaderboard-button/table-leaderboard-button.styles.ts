import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts } from '@theme'

import { TABS_BUTTON_POSITION, TABS_BUTTON_SIZE } from '../../../poker-table-main/poker-table-main.styles'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const LEADERBOARD_ICON_SIZE = 40 * Device.tableScale
export const LEADERBOARD_IMAGE_SIZE = 20 * Device.tableScale
export const LEADERBOARD_ICON_POSITION = TABS_BUTTON_POSITION + TABS_BUTTON_SIZE + (8 * Device.tableScale)

export const styles = StyleSheet.create({
  TableLeaderboardButton: {
    height: LEADERBOARD_ICON_SIZE,
    width: LEADERBOARD_ICON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: LEADERBOARD_ICON_POSITION,
    right: 10,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  LeaderboardIcon: {
    height: LEADERBOARD_IMAGE_SIZE,
    width: LEADERBOARD_IMAGE_SIZE,
    zIndex: 1
  } as ImageStyle,

  CircleProgress: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.black18,
    borderRadius: LEADERBOARD_ICON_SIZE / 2,
    zIndex: -1
  } as ViewStyle,

  TimeContainer: {
    position: 'absolute',
    right: 35,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -2,
    opacity: 0,
  } as ViewStyle,

  TimeInnerContainer: {
    paddingEnd: 10,
    alignItems:'center',
    paddingVertical: 5,
    alignSelf: 'stretch',
  } as ViewStyle,

  TimeText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 10,
    textTransform: 'uppercase'
  } as TextStyle

})
