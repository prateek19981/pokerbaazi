import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TableNextButton: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 60,
    right: 10,
    zIndex: 11,
    padding: 15,
  } as ViewStyle,

  CloseButton: {
    height: 42,
    width: 42,
  } as ImageStyle,

})
