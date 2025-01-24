import { createStyleSheet } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  container: {
    position: 'absolute',
    top: -35,
    bottom: 0,
    width: 140,
    justifyContent: 'center',
    alignItems: 'center'
  },
  glow: {
    width: 280,
    height: 280,
    top: -68,
    bottom: 0,
    position: 'absolute',
    transform: [{ scale: 0 }]
  },
  glare: {
    width: 180,
    height: 180,
    position: 'absolute',
    transform: [{ scale: 0 }],
    top: -20,
    bottom: 0
  }
}))
