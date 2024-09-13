import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  PoweredByContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  } as ViewStyle,

  PoweredByText: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 16,
    color: isDark ? colors.palette.grey70 : colors.palette.grey86
  } as TextStyle
})
