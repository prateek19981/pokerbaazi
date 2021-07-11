import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CircleProgressContainer: { width: 100, height: 100 } as ViewStyle,
  ProgressDataContainer: { position: 'absolute', left: 0, right: 0, top: 17 } as ViewStyle,
  OverlappedProgressView: {
    position: 'absolute',
    top: 1,
  } as ViewStyle,
})
