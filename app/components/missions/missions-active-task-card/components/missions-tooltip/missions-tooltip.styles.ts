import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderWidth: 1,
    borderColor: colors.palette.blueA62,
  } as ViewStyle,

  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  } as ViewStyle,

  ToolTipContent: {
    fontSize: 10,
    color: colors.palette.white,
    letterSpacing: 0.4,
  } as TextStyle,

  TnCText: {
    fontSize: 10,
    color: colors.palette.greyF2,
    textDecorationLine: 'underline',
  } as TextStyle,
})
