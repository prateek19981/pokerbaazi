import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  DescriptionText: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    fontWeight: '400',
  } as TextStyle,

  ToggleText: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.blue28
  } as TextStyle,
})
