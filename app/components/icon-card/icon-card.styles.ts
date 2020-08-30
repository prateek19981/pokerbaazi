import { StyleSheet, ViewStyle } from 'react-native'
import { colors, cardAspectRatio } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    overflow: 'hidden',
    width: 40,
    borderWidth: 1,
    borderRadius: 5,
    aspectRatio: cardAspectRatio,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
})
