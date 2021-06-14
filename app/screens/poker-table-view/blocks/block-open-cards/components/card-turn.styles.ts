import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'

export const styles = StyleSheet.create({
  back: {
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: 'hidden',
  },
  card: {
    ...StyleSheet.absoluteFillObject,
    zIndex: Z_INDEX_BLOCKS.OPEN_CARDS
  },
  face: {
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: 'hidden',
  },
  shadow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.black25,
  },
})
