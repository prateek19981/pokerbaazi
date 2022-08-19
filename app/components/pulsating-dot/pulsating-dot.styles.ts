import { colors } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  AlignItemCenter: {
    alignItems: 'center',
  } as ViewStyle,

  AnimatedActiveIndicatorView: {
    zIndex: 1
  } as ViewStyle,

  ActiveIndicator: {
    height: 6,
    width: 6,
    borderRadius: 6,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AnimatedActiveIndicator: {
    opacity: 0.3,
    position: 'absolute',
  } as ViewStyle,

})
