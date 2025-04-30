import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Line: {
    backgroundColor: colors.palette.blue1D2,
    height: 2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginVertical: 12,
    opacity: 0.5
  },
  ListContainer: { marginVertical: 5 },
  ListContentContainer: { paddingLeft: 16, paddingRight: 6, paddingTop: 16 },
  VideoListContentContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: 16
  },
  ShortsThumbnailContainer: {
    marginLeft: 0,
    marginRight: 16,
    marginTop: 0,
    width: Device.windowWidth * 0.33
  },
  ShortsThumbnailImage: {
    width: Device.windowWidth * 0.33,
    height: Device.windowWidth * 0.59
  },
  MediaContainer: {},
  ItemSeparator: { width: 12 },
  MediaBackgroundContainer: {
    width: Device.screenWidth,
    paddingBottom: 16,
    marginBottom: 24,
    height: 'auto'
  },
  MediaContainerWithoutBackground: {
    width: Device.screenWidth,
    marginBottom: 24,
    height: 'auto'
  }
})
