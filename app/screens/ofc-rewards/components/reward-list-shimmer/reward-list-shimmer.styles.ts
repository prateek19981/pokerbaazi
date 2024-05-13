import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ListLoaderContainer: {
    marginTop: 16,
    marginHorizontal: 16,
  },

  HeaderShimmer: {
    width: '100%',
    height: 146,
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

  Shimmer: {
    width: '100%',
    height: 80,
    marginBottom: 12,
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
