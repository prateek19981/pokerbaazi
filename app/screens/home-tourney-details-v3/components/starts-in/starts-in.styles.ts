import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NumberText: {
    color: colors.palette.brownD4,
    fontFamily: fonts.bold,
    fontSize: 22
  } as TextStyle,

  LabelText: {
    fontSize: 15
  } as TextStyle
})
