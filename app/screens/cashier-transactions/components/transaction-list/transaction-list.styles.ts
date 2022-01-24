import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5,
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,

})
