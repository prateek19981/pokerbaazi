import { StyleSheet, TextStyle } from 'react-native'
import { colors } from './colors'
import { fonts } from './fonts'

export const commonStyles = StyleSheet.create({
  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,
})
