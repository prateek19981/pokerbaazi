import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  PaginationContainer: {
    position: 'absolute',
    bottom: -10,
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ActiveDotStyle: {
    height: 10,
    width: 18,
    borderRadius: 5,
    marginHorizontal: 3
  },
  InactiveDotStyle: {
    height: 8,
    width: 8,
    borderRadius: 4,
    marginHorizontal: 3
  }
})
