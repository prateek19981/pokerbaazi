import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  CustomButtonContainer: {
    borderWidth: 1,
    borderColor: colors.customButtonBorderColor,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SolidButtonContainer: {
    backgroundColor: colors.customButtonBorderColor,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CustomButtonLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.customButtonTextColor
  } as TextStyle,
})
