import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { Device } from '@baazi-games/rn-utils-device'
import { BADGE_HEIGHT, PLAYER_WIDTH } from '../../blocks/block-player/block-player.styles'

export const TOP_UP_SIZE = 26 * Device.tableScale
export const TOP_UP_MARGIN = 6 * Device.tableScale

export const styles = StyleSheet.create({

  TableTopUpButton: {
    position: 'absolute',
    bottom: 1,
    height: BADGE_HEIGHT,
    left: -Device.tableShiftHorizontal + (Device.screenWidth / 2) - (PLAYER_WIDTH / 2) - TOP_UP_SIZE - TOP_UP_MARGIN,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  TopUpIcon: {
    height: TOP_UP_SIZE,
    width: TOP_UP_SIZE,
  } as ImageStyle,

  TopUpLottie: {
    width: TOP_UP_SIZE,
    height: 100 * Device.tableScale,
  },

  TopUpLottieContainer: {
    position: 'absolute',
    left: 28 * Device.tableScale,
    transform: [{ rotate: '90deg' }]
  }

})
