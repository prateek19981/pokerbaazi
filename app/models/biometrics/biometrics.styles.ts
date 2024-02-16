import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  LaterBiometricStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue04
  } as ViewStyle,

  LaterBiometricTextStyle: {
    color: colors.palette.blue04,
  } as TextStyle,
})
