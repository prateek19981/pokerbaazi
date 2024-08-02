import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12
  } as ViewStyle,
  Icon: {
    height: 16,
    width: 16,
    marginRight: 4
  } as ImageStyle,
  Information: {
    fontSize: 11,
    lineHeight: 13,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    marginRight: 2
  } as TextStyle,
  Label: {
    fontSize: 10,
    lineHeight: 13,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7
  } as TextStyle
})
