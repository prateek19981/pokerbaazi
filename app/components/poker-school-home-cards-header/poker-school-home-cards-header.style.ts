import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    alignItems: 'center',
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 20,
  } as ViewStyle,

  ViewAll: {
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    letterSpacing: -0.25,
    color: colors.palette.blue2D
  } as TextStyle,

})
