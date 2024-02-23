import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  FlatList: {
    paddingBottom: Device.tabBarHeight + 10,
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    marginHorizontal: 20
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

})
