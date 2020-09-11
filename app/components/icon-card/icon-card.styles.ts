import { StyleSheet, ViewStyle } from 'react-native'
import { colors, cardAspectRatio } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    overflow: 'hidden',
    width: 40,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: colors.palette.white,
    aspectRatio: cardAspectRatio,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
})
