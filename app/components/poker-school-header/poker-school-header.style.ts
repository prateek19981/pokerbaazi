import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 34,
    paddingBottom: 16,
    alignItems: 'center',
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  } as ViewStyle,

  ViewAll: {
    fontSize: 10,
    lineHeight: 24,
    fontWeight: '500',
    letterSpacing: -0.25,
    color: colors.palette.blue2D
  } as TextStyle,

})
