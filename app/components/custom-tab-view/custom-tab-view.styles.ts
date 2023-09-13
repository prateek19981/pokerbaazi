import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ScenesContainer: {
    height: '100%',
    zIndex: 1,
  } as ViewStyle,

  EmptyView: {
    width: Device.screenWidth
  }
})
