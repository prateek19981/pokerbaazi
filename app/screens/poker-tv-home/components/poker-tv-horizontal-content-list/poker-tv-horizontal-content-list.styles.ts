import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ListContentContainer: { paddingLeft: 16, paddingRight: 6 },
  ShortsThumbnailContainer: {
    marginLeft: 0,
    marginRight: 16,
    marginTop: 0,
    width: Device.windowWidth * 0.33,
  },
  ShortsThumbnailImage: {
    width: Device.windowWidth * 0.33,
    height: Device.windowWidth * 0.59,
  },
  Gap: {
    height: 12
  }
})
