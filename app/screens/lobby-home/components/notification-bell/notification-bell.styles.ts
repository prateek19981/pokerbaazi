import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Bell: {
    height: 30,
    width: 30,
    right: -6
  } as ViewStyle,

  Bubble: {
    height: 16,
    width: 16,
    borderRadius: 7,
    backgroundColor: colors.palette.redC0F,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 0
  } as ViewStyle,

  Count: {
    fontFamily: fonts.medium,
    fontSize: 8,
    color: colors.palette.white
  } as TextStyle

})
