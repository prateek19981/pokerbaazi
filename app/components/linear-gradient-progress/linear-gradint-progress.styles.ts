import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ProgressBox: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.palette.redCDD
  } as ViewStyle,

  ProgressFilled: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    // width: '100%'
  } as ViewStyle
})
