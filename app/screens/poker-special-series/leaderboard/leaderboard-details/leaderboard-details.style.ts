import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  ScreenHeader: {

  } as ViewStyle,

  CardView: {
    margin: 15,
    padding: 15
  } as ViewStyle,

  Title: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.medium,
    marginBottom: 20,
    textTransform: 'uppercase'
  } as TextStyle,

  Description: {
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle

})
