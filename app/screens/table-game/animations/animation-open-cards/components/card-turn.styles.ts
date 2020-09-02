import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  back: {
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: 'hidden',
  },
  card: {
    ...StyleSheet.absoluteFillObject,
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
