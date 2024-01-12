import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
  },
  FilterContainer: {
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.greyF2,
  },
  ListContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  ListCardContainer: {
    paddingTop: 10,
  },
  ShimmerEarning: {
    height: 200,
    width: '100%',
    marginVertical: 20,
    borderRadius: 10
  },
  ShimmerContainer: {
    height: 80,
    width: '100%',
    marginBottom: 10,
    borderRadius: 10
  }
})
