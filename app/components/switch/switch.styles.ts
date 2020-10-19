import { StyleSheet, ViewStyle } from 'react-native'

const hairlineWidth = StyleSheet.hairlineWidth

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderRadius: 16,
    height: 31,
    width: 51,
    borderWidth: hairlineWidth,
  } as ViewStyle,

  Thumb: {
    height: 29,
    width: 26,
    borderRadius: 100,
    borderWidth: hairlineWidth,
  } as ViewStyle,
})
