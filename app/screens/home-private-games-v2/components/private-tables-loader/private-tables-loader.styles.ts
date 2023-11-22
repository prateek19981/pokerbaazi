import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingVertical: 36,
    paddingHorizontal: 16,
  } as ViewStyle,

  ShimmerPlaceholderContainer: {

  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

})
