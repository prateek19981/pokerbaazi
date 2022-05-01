import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  },

  Button: {
    paddingVertical: 20,
    alignItems: 'center',
    backgroundColor: colors.primaryDarker
  } as ViewStyle,

  ButtonLabel: {
    color: colors.palette.white,
    fontSize: 15
  } as TextStyle

})
