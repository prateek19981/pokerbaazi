import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  LoaderContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  BlockStyle: {
    height: 20,
    width: 10,
    backgroundColor: colors.palette.black,
    marginHorizontal: 2.5,
  } as ViewStyle
})
