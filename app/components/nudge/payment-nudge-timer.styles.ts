import { StyleSheet, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Timer: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
  } as TextStyle,
})
