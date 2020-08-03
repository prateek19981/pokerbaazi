import { ViewStyle, StyleSheet } from 'react-native'
import { colors } from '../../theme'
import device from '../../utils/device'

export const tinyCarousel = {
  width: device.screenWidth - 40,
  height: 140,
  marginTop: 10
}

export const mainCarousel = {
  width: device.screenWidth,
  itemWidth: device.screenWidth * 0.73,
}

export const styles = StyleSheet.create({
  BackgroundImage: {
    ...StyleSheet.absoluteFillObject
  },

  MainCarousel: {
    flex: 1,
    justifyContent: 'center'
  },
  MainCarouselContent: {
    paddingHorizontal: (device.screenWidth - mainCarousel.itemWidth) / 2,
  } as ViewStyle,
  Card: {
    alignSelf: 'center',
    borderRadius: 16,
    elevation: 4,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  } as ViewStyle,

  Root: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

})
