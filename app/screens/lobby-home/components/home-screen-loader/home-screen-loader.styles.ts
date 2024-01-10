import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '../home-screen-main/home-screen-main.styles'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    flex: 1,
    marginTop: HEADER_HEIGHT
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 16,
    height: 100,
  } as ViewStyle,

  ShimmerPlaceholderView: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  ShimmerPlaceholderGrid: {
    width: (Device.screenWidth - 60) / 2,
    borderRadius: 16,
    marginVertical: 16,
    height: 100,
  } as ViewStyle,

})
