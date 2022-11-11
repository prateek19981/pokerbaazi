import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SliderButton: {
    backgroundColor: colors.palette.black1AD8,
  } as ViewStyle,

  SliderButtonPressable: {
    width: 60,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SliderButtonText: {
    fontSize: 30,
    fontFamily: fonts.bold,
    color: colors.palette.white,
  } as TextStyle,
})
