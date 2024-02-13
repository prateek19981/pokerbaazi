import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@components'

export const styles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20,
    paddingTop: HEADER_HEIGHT + 10,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
    height: 160,
  } as ViewStyle,
})
