import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  face: {
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: 'hidden',
    zIndex: Z_INDEX_BLOCKS.OPEN_CARDS
  },
})
