import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CustomButtonContainer: {
    height: 21,
    width: 72,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CustomButtonLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue67
  } as TextStyle,
})
