import { StyleSheet } from 'react-native'
import { colors } from '../../theme'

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
})

// ANIMATION
export const shadow = animatedValue => ({

  shadowColor: "#000",
  shadowOpacity: 0.34,
  shadowRadius: 6.27,
  ShadowOffset: {
    width: 0,
    height: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 5],
    }),
  },

  elevation: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 10],
  }),

  // elevation: animatedValue.interpolate({
  //   inputRange: [0, 1],
  //   outputRange: [20, 1],
  // }),
  // shadowRadius: animatedValue.interpolate({
  //   inputRange: [0, 1],
  //   outputRange: [1.0, 3.84],
  // }),
  // shadowOffset: {
  //   width: 0,
  //   height: animatedValue.interpolate({
  //     inputRange: [0, 1],
  //     outputRange: [1, 2],
  //   }),
  // },
  // shadowOpacity: animatedValue.interpolate({
  //   inputRange: [0, 1],
  //   outputRange: [0.18, 0.25],
  // }),
})
