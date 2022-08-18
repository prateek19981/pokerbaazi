import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 12,
  } as ViewStyle,

})
