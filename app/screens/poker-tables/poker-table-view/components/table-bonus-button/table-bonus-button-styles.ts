import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { LEADERBOARD_ICON_POSITION, LEADERBOARD_ICON_SIZE } from '../table-leaderboard-button/table-leaderboard-button.styles.ts'

export const styles = StyleSheet.create({
  TableBonusButton: {
    position: 'absolute',
    top: LEADERBOARD_ICON_POSITION,
    right: 10 + (LEADERBOARD_ICON_SIZE) + 6,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  BonusIcon: {
    height: 32,
    width: 32
  } as ImageStyle,
})
