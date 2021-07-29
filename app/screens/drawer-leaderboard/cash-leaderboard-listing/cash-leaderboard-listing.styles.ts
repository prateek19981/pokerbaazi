import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,
  FilterContainer: {
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 5,
  } as ViewStyle,

  FilterContainerBanners: {
    marginTop: 0,
  } as ViewStyle,
})
