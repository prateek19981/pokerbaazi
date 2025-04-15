import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet } from '@theme'
import { ImageStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  CarouselContainerStyle: {
    position: 'relative',
    width: '100%',
    height: '100%'
  } as ViewStyle,

  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 8,
    left: 0,
    right: 0
  } as ViewStyle,

  paginationBottomOffset: {
    bottom: 50
  } as ViewStyle,

  PaginationActiveDot: {
    backgroundColor: colors.palette.white,
    height: 8,
    width: 8,
    borderRadius: 8,
    marginHorizontal: 4
  } as ViewStyle,

  PaginationInActiveDot: {
    backgroundColor: colors.palette.transparent,
    borderColor: colors.palette.white,
    borderWidth: 1,
    height: 8,
    width: 8,
    borderRadius: 8,
    marginHorizontal: 4
  } as ViewStyle,

  BannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  BannerStyle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.screenWidth
  } as ImageStyle
}))
