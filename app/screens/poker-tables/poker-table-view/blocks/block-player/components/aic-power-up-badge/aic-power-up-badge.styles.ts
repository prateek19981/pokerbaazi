import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BADGE_HEIGHT, PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  PowerStatus: {
    bottom: -13 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.COMMON_MODAL,
    height: 18 * Device.tableScale,
    width: 70 * Device.tableScale,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  PowerUpActiveRocketContainer: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.COMMON_MODAL - 1,
    height: PLAYER_HEIGHT,
    width: PLAYER_WIDTH,
    bottom: 0,
    borderRadius: 6 * Device.tableScale,
    alignItems: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  PowerUpActiveRocket: {
    height: '110%',
    width: '110%',
    bottom: -PLAYER_HEIGHT / 5,
  } as ViewStyle,

  PowerUpActiveParticles: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    zIndex: -1
  } as ViewStyle,

  PowerUpActiveParticlesImage: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    display: 'none',
    zIndex: -1
  } as ImageStyle,

  PowerUpActiveContainer: {
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    backgroundColor: colors.palette.black1,
    height: BADGE_HEIGHT,
    width: PLAYER_WIDTH,
    borderRadius: 6 * Device.tableScale,
    borderCurve: 'continuous',
    borderWidth: 1.3 * Device.tableScale,
    borderColor: colors.palette.grey70,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  PowerUpText: {
    color: colors.palette.yellowFBE2,
    fontFamily: fonts.bold,
    fontSize: 9 * Device.tableScale,
    lineHeight: 10 * Device.tableScale
  } as TextStyle,

  PowerUpActiveText: {
    color: colors.palette.yellowEC
  } as TextStyle

})