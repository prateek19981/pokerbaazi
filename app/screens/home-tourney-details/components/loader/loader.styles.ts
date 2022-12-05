import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  } as ViewStyle,

  ShimmerPlaceholderListContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 30,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

  ShimmerPlaceholderList: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
    height: 70
  } as ViewStyle,

})
