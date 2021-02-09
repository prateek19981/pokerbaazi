import { StyleSheet, ViewStyle } from 'react-native'
import { colors, } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,
  Filters: {
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 5
  } as ViewStyle
})
