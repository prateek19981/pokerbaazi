import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: 'auto',
    borderRadius: 10,
    padding: 4,
  } as ViewStyle,
  innerContainer: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 10,
    borderWidth: 5,
  } as ViewStyle,
})
