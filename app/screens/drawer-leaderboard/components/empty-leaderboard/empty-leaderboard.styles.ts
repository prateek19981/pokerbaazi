import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet } from 'react-native'
export const styles = StyleSheet.create({
  EmptyContainer: {
    height: Device.screenHeight - Device.tabBarHeight
  },
})
