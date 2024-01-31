import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

  ShimmerPlaceholderOthers: {
    marginTop: 20,
    height: 72,
    width: Device.screenWidth - 40,
    marginHorizontal: 20,
    borderRadius: 12,
  } as ViewStyle,

})
