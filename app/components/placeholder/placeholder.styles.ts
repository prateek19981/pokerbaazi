import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Flex: {
    flex: 1
  },
  Wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 2,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 100000000,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
  } as ViewStyle,
})
