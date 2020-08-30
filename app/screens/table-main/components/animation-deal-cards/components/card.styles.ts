import { StyleSheet, ViewStyle, ImageStyle } from 'react-native'
const scale = 1

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
  } as ViewStyle,
  CardBig: {
    height: 40 * scale,
    width: 30 * scale,
  } as ViewStyle,
  CardSmall: {
    borderRadius: 2.5,
    height: 20 * scale,
    width: 15 * scale,
  } as ViewStyle
})
