import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: 'auto',
    borderRadius: 10,
    padding: 4,
  } as ViewStyle,
  innerContainer: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    borderWidth: 5,
  } as ViewStyle,
})
