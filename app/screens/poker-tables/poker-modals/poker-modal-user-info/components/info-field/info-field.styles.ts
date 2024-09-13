import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RowAlignedText: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CategoryText: {
    color: colors.sideDrawerLabelColorV2,
    fontSize: 10,
    fontFamily: fonts.medium,
    marginRight: 2
  } as TextStyle
})
