import { colors } from '@theme'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ImageContainer: {
    elevation: 4,
    shadowColor: colors.palette.greyShadow,
    backgroundColor: colors.palette.white,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 1,
    borderRadius: 30
  } as ViewStyle,

  ButtonImage: {
    width: 56,
    height: 55
  } as ImageStyle
})
