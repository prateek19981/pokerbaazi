import { ImageStyle, Platform, StyleSheet, ViewStyle } from 'react-native'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  PowerUpLottieDrop: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    transform: [{ scale: 3 }],
    bottom: 10 * Device.tableScale
  } as ViewStyle,

  PowerUpGlow: {
    position: 'absolute',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    transform: [{ scale: 1.6 }]
  } as ImageStyle

})