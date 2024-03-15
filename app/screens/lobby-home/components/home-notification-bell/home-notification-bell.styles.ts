import { colors } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TableRoundButton: {
    height: 24,
    width: 24,
  } as ViewStyle,

  NotificationDot: {
    position: 'absolute',
    right: 2,
    top: 2,
    backgroundColor: colors.palette.red06,
    height: 8,
    width: 8,
    borderRadius: 4,
  } as ViewStyle,
})
