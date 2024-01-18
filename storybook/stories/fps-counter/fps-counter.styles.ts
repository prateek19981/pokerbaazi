import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AnimatedContainer: {
    width: 200,
    height: 200,
    backgroundColor: colors.palette.green04
  } as ViewStyle,

  FPSText: {
    marginVertical: 50,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 24,
    color: colors.palette.black00
  } as TextStyle
})
