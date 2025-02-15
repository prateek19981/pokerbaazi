import { ImageStyle, StyleSheet } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { AVATAR_RING_WIDTH, AVATAR_RING_HEIGHT, AVATAR_CONTAINER_SIZE } from '../seat-avatar/seat-avatar.styles'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  CrownImage: {
    position: 'absolute',
    width: AVATAR_RING_WIDTH,
    height: AVATAR_RING_HEIGHT,
    top: -6 * Device.tableScale,
    left: 1.3 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.PLAYER
  } as ImageStyle,

  Lottie: {
    position: 'absolute',
    width: AVATAR_CONTAINER_SIZE * 1.6,
    height: AVATAR_CONTAINER_SIZE * 1.7,
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    top: -23 * Device.tableScale
  }
})
