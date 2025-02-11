import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ListLoaderContainer: {
    marginHorizontal: 16,
    marginVertical: 8
  },

  Shimmer: {
    width: '100%',
    height: 107,
    marginVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
})
