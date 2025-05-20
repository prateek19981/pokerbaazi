import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ItemContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  TimeText: {
    fontFamily: fonts.bold,
    fontSize: 22
  } as TextStyle,

  LabelText: {
    fontFamily: fonts.bold,
    fontSize: 16
  } as TextStyle
})
