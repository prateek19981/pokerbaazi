import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import {
  LEADERBOARD_ICON_POSITION,
  LEADERBOARD_ICON_SIZE
} from '../../../../components/table-leaderboard-button/table-leaderboard-button.styles.ts'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config.ts'
import { LOTTIE_SCREEN_RATIO } from '../splash-the-pot-animation-lottie/splash-the-pot-animation-lottie.styles.ts'

export const styles = StyleSheet.create({

  SplashPotIconContainer: {
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT_PLACE_HOLDER,
    position: 'absolute',
    top: -Device.tableShift + LEADERBOARD_ICON_POSITION + LEADERBOARD_ICON_SIZE + (8 * LOTTIE_SCREEN_RATIO),
    right: -Device.tableShiftHorizontal,
    height: Math.floor(49 * LOTTIE_SCREEN_RATIO),
    width: Math.floor(49 * LOTTIE_SCREEN_RATIO),
  } as ViewStyle,

  SplashedPotIconContainer: {
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT_PLACE_HOLDER,
    position: 'absolute',
    top: -Device.tableShift + LEADERBOARD_ICON_POSITION + LEADERBOARD_ICON_SIZE + (8 * LOTTIE_SCREEN_RATIO),
    right: -Device.tableShiftHorizontal,
    height: Math.floor(60 * LOTTIE_SCREEN_RATIO),
    width: Math.floor(60 * LOTTIE_SCREEN_RATIO),
  } as ViewStyle,

  SplashPotIcon: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

})
