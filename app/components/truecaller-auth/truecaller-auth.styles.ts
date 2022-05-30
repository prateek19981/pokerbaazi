import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ButtonContainer: {
    backgroundColor: colors.palette.lightblue,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    height: 48
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  TextContainer: { margin: 10 } as ViewStyle,

  ErrorText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.red,
    marginVertical: 20,
    textAlign: 'center'
  } as TextStyle
})
