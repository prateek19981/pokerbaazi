import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SlideAnimationContainer: {
      overflow: 'hidden',
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    },
    SlideAnimation: {
      width: 20,
      height: '150%',
      backgroundColor: colors.palette.white,
      opacity: 0.5,
      transform: [{ rotateZ: '-160deg' }, { translateX: 22 }],
      marginHorizontal: 5
    },
    SlideAnimationSmall: {
      width: 12
    }
  })
