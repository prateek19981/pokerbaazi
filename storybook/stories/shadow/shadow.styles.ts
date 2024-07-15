import { colors } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 18,
    fontWeight: 'bold',
  } as TextStyle,

  ShadowStyle: {
    height: 200,
    width: 200,
    backgroundColor: colors.palette.red,
    marginVertical: 30
  } as ViewStyle,

  SliderStyle: {
    width: '100%'
  } as ViewStyle

})
