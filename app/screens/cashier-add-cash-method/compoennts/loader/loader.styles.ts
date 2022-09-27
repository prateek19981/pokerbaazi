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
    marginVertical: 12,
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

})
