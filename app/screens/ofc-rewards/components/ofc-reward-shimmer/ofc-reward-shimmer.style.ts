import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SlideAnimationContainer: {
      overflow: 'hidden',
      position: 'absolute',
      width: '100%',
      top: 0,
      bottom: 0
    },
    SlideAnimation: {
      width: 15,
      height: '120%',
      backgroundColor: colors.palette.white,
      opacity: 0.5,
      transform: [{ rotateZ: '160deg' }, { translateX: -20 }],
      marginHorizontal: 2
    },
    SlimAnimation: { width: 5 }
  })
