import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Button: {
    margin: 10,
  } as ViewStyle,

  NumberContainer: {
    backgroundColor: colors.palette.black
  } as TextStyle,

  Number: {
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle

})
