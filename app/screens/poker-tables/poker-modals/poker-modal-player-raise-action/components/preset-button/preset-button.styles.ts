import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  ButtonCommon: {
    flex: 1,
    marginEnd: 10,
    borderRadius: 4,
    height: 36,
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonRaiseCommonDisabled: {
    opacity: 0,
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,
})
