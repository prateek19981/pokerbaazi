import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 20,
    paddingTop: 10
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
    height: 160
  } as ViewStyle
})
