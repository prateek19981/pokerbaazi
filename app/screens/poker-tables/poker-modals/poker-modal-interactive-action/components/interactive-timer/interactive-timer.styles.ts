import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  TimerText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: colors.palette.white
  } as TextStyle,

  TimerInnerContainer: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TimerBackground: {
    position: 'absolute',
    borderRadius: 60,
    borderWidth: 5,
    backgroundColor: colors.palette.black12,
    borderColor: colors.palette.black12
  } as ViewStyle,

  TimeLeftWarning: {
    color: colors.palette.yellow0B
  } as TextStyle,

  TimeLeftHazard: {
    color: colors.palette.red
  } as TextStyle

})
