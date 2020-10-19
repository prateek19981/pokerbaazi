import { StyleSheet, ViewStyle } from 'react-native'

const hairlineWidth = StyleSheet.hairlineWidth

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderRadius: 16,
    height: 31,
    width: 51,
  } as ViewStyle,

  Thumb: {
    height: 27,
    width: 27,
    borderRadius: 27 / 2,
    margin: 2
  } as ViewStyle,
})
