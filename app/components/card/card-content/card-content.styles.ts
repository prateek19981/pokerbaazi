import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  bar: {
    height: 10,
    borderRadius: 3,
    justifyContent: "center",
    shadowColor: colors.palette.greyCC,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,

    elevation: 5,
  },
})
