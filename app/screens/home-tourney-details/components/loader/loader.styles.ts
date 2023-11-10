import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ShimmerPlaceholderContainer: {
    height: Device.screenHeight,
    backgroundColor: colors.screenBackgroundColorHigh,
    position: 'absolute',
    top: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
  } as ViewStyle,

  ShimmerPlaceholder: {
    borderRadius: 16,
    marginVertical: 8,
    width: Device.screenWidth - 40,
    marginLeft: 20,
  } as ViewStyle,

  ShimmerPlaceholderTab: {
    borderRadius: 0,
    marginVertical: 8,
    marginTop: 0,
    width: Device.screenWidth,
    marginLeft: 0,
  } as ViewStyle,

  ShimmerPlaceholderListContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 30,
  } as ViewStyle,

  ShimmerPlaceholderList: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
    height: 70
  } as ViewStyle,

})
