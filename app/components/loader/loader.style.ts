import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  LoaderContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  BorderStyle: {
    marginHorizontal: 1.5,
    borderWidth: 1,
  } as ViewStyle,

  BlockStyle: {
    height: 15,
    width: 5,
    backgroundColor: colors.palette.black,
  } as ViewStyle
})
