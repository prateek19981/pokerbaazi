import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const tinyCarousel = {
  width: Device.screenWidth - 40,
  height: 140,
  marginTop: 10,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.73,
}

export const styles = StyleSheet.create({
  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  MainCarousel: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  MainCarouselContent: {
    paddingHorizontal: (Device.screenWidth - mainCarousel.itemWidth) / 2,
  } as ViewStyle,

  Card: {
    alignSelf: 'center',
    borderRadius: 16,
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.30,
    // shadowRadius: 4.65,
    // elevation: 8,
  } as ViewStyle,
  IconAvatar: {
    height: 32,
    width: 32,
    borderColor: colors.palette.white,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  TableRoundButton: {
    height: 24,
    width: 24,
    marginLeft: 24,
  },
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

  OpenTable: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
  },

  OpenTableText: {
    color: colors.palette.goldFB,
    textAlign: 'center',
  } as TextStyle,

  NotificationDot: {
    position: 'absolute',
    right: 2,
    top: 2,
  } as ViewStyle,

})
