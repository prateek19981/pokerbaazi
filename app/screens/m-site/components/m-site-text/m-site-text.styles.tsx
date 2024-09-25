import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  BodyTextContainer: {
    paddingHorizontal: 15,
    paddingTop: 25
  } as ViewStyle,

  HeaderText: {
    fontSize: 14,
    color: colors.palette.black212,
    marginBottom: 16,
    fontWeight: '700'
  } as TextStyle,

  BodyText: {
    fontSize: 14,
    color: colors.palette.black80
  } as TextStyle
})
