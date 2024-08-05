import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const CAROUSEL_WIDTH = Device.screenWidth - 32
export const CAROUSEL_ITEM_WIDTH = Device.screenWidth - 64

export const styles = StyleSheet.create({
  BannerContainer: {
    marginTop: 24,
    borderRadius: 22,
    marginHorizontal: 16,
    backgroundColor: colors.palette.blue221,
    paddingLeft: 12,
  },
  
  BannerContainerContent: {
    paddingVertical: 20,    
    overflow: 'hidden'
  } as ViewStyle,

  PaginationContainer: {
    marginBottom: 10,
  } as ViewStyle,
})
