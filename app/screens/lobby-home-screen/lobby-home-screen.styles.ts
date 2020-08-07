import { ViewStyle, StyleSheet } from 'react-native'
import { colors } from '../../theme'
import { Device } from '../../utils'

export const tinyCarousel = {
  width: Device.screenWidth - 40,
  height: 140,
  marginTop: 10
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.73,
}

export const styles = StyleSheet.create({
  BackgroundImage: {
    ...StyleSheet.absoluteFillObject
  },
  Header: {
    backgroundColor: colors.palette.transparent,
    borderBottomWidth: 0,
    paddingHorizontal: 21,
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  MainCarousel: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  MainCarouselContent: {
    paddingHorizontal: (Device.screenWidth - mainCarousel.itemWidth) / 2,
  } as ViewStyle,

  Card: {
    alignSelf: 'center',
    borderRadius: 16,
    elevation: 10,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  } as ViewStyle,
  AvatarIcon: {
    height: 32,
    width: 32,
    borderColor: colors.palette.white,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  Icon: {
    height: 24,
    width: 24,
    marginLeft: 24,
  },
  Root: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

})
