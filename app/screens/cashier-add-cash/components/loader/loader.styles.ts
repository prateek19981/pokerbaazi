import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    marginHorizontal: 20,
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
    top: 0,
    bottom: 0
  } as ViewStyle,

  LoaderContainer: { flexDirection: 'row', justifyContent: 'space-between' } as ViewStyle,

  TopShimmer: { height: 32, width: 140, borderRadius: 14 }as ViewStyle,

  BottomShimmer: { height: 32, width: 100, borderRadius: 14 } as ViewStyle,

  Height120: { height: 120 } as ViewStyle,
  Height100: { height: 100 } as ViewStyle,
  Height240: { height: 240 } as ViewStyle,
  Height80: { height: 80 } as ViewStyle,
})
