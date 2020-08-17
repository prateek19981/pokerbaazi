import { StyleSheet } from 'react-native'
import Animated from 'react-native-reanimated'

import { colors } from '@theme'

const {
  interpolate
} = Animated

export const styles = StyleSheet.create({
  Container: {
    shadowColor: colors.palette.black,
    borderRadius: 6,
    backgroundColor: colors.palette.white,
  },
  Disabled: {
    borderWidth: 1,
    borderColor: colors.palette.greyE2,
  },
  ContainerWithShadow: {
    borderRadius: 6,
    backgroundColor: colors.palette.white,

    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
  },
})

// ANIMATION
export const shadow = animatedValue => ({
  shadowColor: colors.palette.shadowColor,
  shadowOpacity: interpolate(animatedValue, {
    inputRange: [0, 1],
    outputRange: [0.25, 0.34],
  }),
  shadowRadius: interpolate(animatedValue, {
    inputRange: [0, 1],
    outputRange: [3.84, 6.27],
  }),
  shadowOffset: {
    width: 0,
    height: 5,
  },
  // shadowOffset: {
  //   width: 0,
  //   height: interpolate(animatedValue, {
  //     inputRange: [0, 1],
  //     outputRange: [2, 5],
  //   }),
  // },

  elevation: interpolate(animatedValue, {
    inputRange: [0, 1],
    outputRange: [3, 10],
  }),
})
