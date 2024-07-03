import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  BodyTextContainer: {
    paddingHorizontal: 15,
    paddingTop: 25,
  } as ViewStyle,
  BodyText: {
    fontSize: 14,
    color: colors.palette.black80,
    lineHeight: 20,
  } as TextStyle,
})
