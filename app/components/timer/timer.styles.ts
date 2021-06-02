import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  BreakCR: {
    justifyContent: 'center',
  } as ViewStyle,

  Colon: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TimerColon: {
    fontSize: 17,
    color: colors.palette.white,
    textAlign: 'center',
    marginLeft: 3,
  } as TextStyle,

  SVGLabel: {
    marginLeft: 3,
  } as ViewStyle,

  TimerLabel: {
    fontFamily: fonts.regular,
    fontSize: 29,
    textAlign: 'center',
    color: colors.palette.black,
    height: 39,
    padding: 0,
  } as TextStyle,

  FlexRow: {
    flexDirection: 'row',
  } as ViewStyle,
})
