import { StyleSheet } from 'react-native'
import { colors } from '../../theme'

export default StyleSheet.create({
  container: {
    shadowColor: colors.palette.black,
    borderRadius: 6,
    backgroundColor: colors.palette.white,
  },
  disabled: {
    borderWidth: 1,
    borderColor: colors.palette.greyE2,
  },
})

// ANIMATION
export const shadow = animatedValue => ({
  shadowRadius: animatedValue.interpolate({
    inputRange: [1, 5],
    outputRange: [1.0, 3.84],
  }),
  elevation: animatedValue,
  shadowOffset: {
    width: 0,
    height: animatedValue.interpolate({
      inputRange: [1, 5],
      outputRange: [1, 2],
    }),
  },
  shadowOpacity: animatedValue.interpolate({
    inputRange: [1, 5],
    outputRange: [0.18, 0.25],
  }),
})
