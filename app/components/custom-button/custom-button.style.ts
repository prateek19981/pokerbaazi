import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  CustomButtonContainer: {
    height: 21,
    width: 72,
    borderWidth: 1,
    borderColor: colors.customButtonBorderColor,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SolidButtonContainer: {
    height: 21,
    width: 72,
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
