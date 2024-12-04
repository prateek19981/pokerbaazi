import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DigitContainer: {
    borderRadius: 4,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2
  } as ViewStyle,

  DigitText: {
    fontFamily: fonts.medium,
    fontSize: 29,
    textAlign: 'center',
    color: colors.palette.black
  } as TextStyle,

  Colon: {
    marginHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TimerColon: {
    fontSize: 28,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle
})
