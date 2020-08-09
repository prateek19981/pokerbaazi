import { StyleSheet, ViewStyle } from 'react-native'

export const flatListStyles = StyleSheet.create({
  Empty: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Wrapper: {
    flex: 1,
  } as ViewStyle,
})
