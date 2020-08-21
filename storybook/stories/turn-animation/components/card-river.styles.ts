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
  },
  faceLarge: {
    flexDirection: 'row',
    right: 0,
  },
  faceSmall: {
    flexDirection: 'row-reverse',
    left: 0,
    zIndex: 1000,
  },
  side: {
    backfaceVisibility: 'hidden',
    bottom: 0,
    flexDirection: 'row',
    overflow: 'hidden',
    position: 'absolute',
    top: 0,
  },
})
