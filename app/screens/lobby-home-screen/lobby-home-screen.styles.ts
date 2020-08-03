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
  height: (
    device.screenHeight -
    tinyCarousel.height -
    device.tabBarHeight -
    tinyCarousel.marginTop -
    device.statusBarHeight
  )
}

export const styles = StyleSheet.create({
  BackgroundImage: {
    ...StyleSheet.absoluteFillObject
  },

  MainCarousel: {
    paddingTop: 5,
    paddingLeft: (device.screenWidth - mainCarousel.itemWidth) / 2,
    paddingRight: (device.screenWidth - mainCarousel.itemWidth) / 2,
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
