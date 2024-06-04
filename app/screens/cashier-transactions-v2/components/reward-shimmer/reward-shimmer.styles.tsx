import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SlideAnimationContainer: {
      overflow: 'hidden',
      height: '100%',
      position: 'absolute',
      width: '100%',
    },
    SlideAnimation: {
      width: 15,
      height: '120%',
      backgroundColor: colors.palette.orange00,
      opacity: 0.04,
      transform: [{ rotateZ: '-160deg' }, { translateX: 22 }],
      marginHorizontal: 5,
    },
  })
