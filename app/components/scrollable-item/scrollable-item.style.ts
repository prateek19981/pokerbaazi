import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    zIndex: 5
  } as ViewStyle,

  BelowButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    top: 0,
    zIndex: 1,
  }
})
