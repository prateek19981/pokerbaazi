import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ExclusiveBenefitsCardContainer: {} as ViewStyle,

  ExclusiveBenefitsText1: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.black5F,
  } as TextStyle,

  ExclusiveBenefitsText2: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.black5F,
  } as TextStyle,

  BenefitsCaruselContainer: {
    marginTop: 13,
  } as ViewStyle,

})
