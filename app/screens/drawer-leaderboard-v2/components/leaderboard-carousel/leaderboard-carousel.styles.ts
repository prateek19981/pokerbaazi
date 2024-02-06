import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: -16,
  },
  SingleItemContainer: {
    marginHorizontal: -16,
    height: Device.isAndroid ? 150 : 130,
    marginBottom: 10
  },
  Shimmer: {
    width: '100%',
    borderRadius: 8,
    height: 150
  }
})
