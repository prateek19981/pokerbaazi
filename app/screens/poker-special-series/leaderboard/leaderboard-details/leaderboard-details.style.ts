import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  CardView: {
    margin: 15,
    padding: 15,
    backgroundColor: colors.inverseWhiteBlackColor,
  } as ViewStyle,

  Title: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.medium,
    marginBottom: 20,
    textTransform: 'uppercase',
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  Description: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor
  } as TextStyle

})
