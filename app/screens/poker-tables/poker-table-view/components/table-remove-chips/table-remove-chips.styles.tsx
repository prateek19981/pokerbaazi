import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { BADGE_HEIGHT, PLAYER_WIDTH } from '../../blocks/block-player/block-player.styles'
import { TOP_UP_MARGIN, TOP_UP_SIZE } from '../table-top-up-button/table-top-up-button.styles'

export const styles = StyleSheet.create({
  TableRemoveChipsButton: {

    position: 'absolute',
    bottom: 1,
    height: BADGE_HEIGHT,
    left: -Device.tableShiftHorizontal + (Device.screenWidth / 2) - (PLAYER_WIDTH / 2) - TOP_UP_SIZE - TOP_UP_MARGIN,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  RemoveChipsIcon: {
    height: TOP_UP_SIZE,
    width: TOP_UP_SIZE,
  } as ImageStyle,

})
