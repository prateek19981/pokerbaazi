import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Empty: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  FlatList: {
    flexGrow: 1,
    paddingVertical: 6,
  } as ViewStyle,

  Gradient: {
    height: 18,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  Placeholder: {
    elevation: 25,
    marginHorizontal: 16,
    marginVertical: 12,
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  FlatListHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  } as ViewStyle,

  FlatListFooter: {
    height: Device.isIOS ? 280 : 420
  },

  ShimmerPlaceholderContainer: {
    marginHorizontal: 20
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

  ErrorLottie: {
    height: Device.screenWidth / 2.3,
    width: Device.screenWidth / 2.3,
    marginVertical: 10
  }

})
