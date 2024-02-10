import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

const SCREEN_MARGIN = 16

export const styles = StyleSheet.create({

  ShimmerPlaceholderBanner: {
    width: Device.screenWidth,
    borderBottomRightRadius: 28,
    borderBottomLeftRadius: 28,
    marginBottom: 16,
    height: 340,
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    flex: 1,
    marginHorizontal: SCREEN_MARGIN,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - (SCREEN_MARGIN * 2),
    borderRadius: 16,
    marginVertical: 16,
    height: 100,
  } as ViewStyle,

  ShimmerPlaceholderView: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  ShimmerPlaceholderGrid: {
    width: (Device.screenWidth - (SCREEN_MARGIN * 3)) / 2,
    borderRadius: 16,
    marginVertical: 16,
    height: 250,
  } as ViewStyle,

})
