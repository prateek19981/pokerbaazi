import { colors } from '@theme'
import { Platform, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    marginBottom: 24,
    paddingBottom: 16,
    backgroundColor: colors.palette.black141,
  } as ViewStyle,

  contentContainer: {
    marginLeft: 16,
    paddingRight: 32,
  },
  itemSeparator: { width: 12 }
})
