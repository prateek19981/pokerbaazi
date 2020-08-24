import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: 80,
    height: 80,
    // alignSelf: 'center'
  } as ViewStyle,
  CloudBlob: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
  Particle: {
    position: 'absolute',
    width: 20,
    height: 20,
    left: '50%',
    top: '50%',
    marginLeft: -10,
    marginTop: -10,
  } as ViewStyle,
})
