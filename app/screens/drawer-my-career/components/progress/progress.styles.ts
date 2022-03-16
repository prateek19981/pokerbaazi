import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  CircleProgressContainer: { width: 100, height: 100 } as ViewStyle,
  ProgressDataContainer: { position: 'absolute', left: 0, right: 0, top: 17 } as ViewStyle,
  OverlappedProgressView: {
    position: 'absolute',
    top: 1,
  } as ViewStyle,
  EmptyProgress: {
    backgroundColor: colors.palette.black08,
    height: 4,
    borderRadius: 100
  },
  ProgressContainer: {
    height: 6,
    backgroundColor: colors.palette.orangeFF9,
    top: -1,
    bottom: 0,
    right: 0,
    left: 0,
    borderRadius: 100,
    position: 'absolute'
  }
})
