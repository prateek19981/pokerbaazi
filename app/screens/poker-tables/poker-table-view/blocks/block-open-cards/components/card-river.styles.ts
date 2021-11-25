import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  backLarge: {
    flexDirection: 'row-reverse',
    right: 0,
  },
  backSmall: {
    left: 1,
  },
  card: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.OPEN_CARDS
  },
  faceLarge: {
    flexDirection: 'row',
    right: 0,
  },
  faceSmall: {
    flexDirection: 'row-reverse',
    left: 0,
    zIndex: Z_INDEX_BLOCKS.OPEN_CARDS_RIVER_FACE_SMALL,
  },
  side: {
    backfaceVisibility: 'hidden',
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    overflow: 'hidden',
    position: 'absolute',
  },
})
