import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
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
  } as ViewStyle,

  TableRoundButton: {
    height: 24,
    width: 24,
    marginLeft: 24,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

  OpenTable: {
    position: 'absolute',
    flexDirection: 'row',
    bottom: 11,
    height: 32,
    borderRadius: 20,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black1F,
    shadowColor: colors.palette.black4D,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  OpenTableText: {
    color: colors.palette.whiteFF,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 16,
    marginRight: 6,
  } as TextStyle,

  NotificationDot: {
    position: 'absolute',
    right: 2,
    top: 2,
  } as ViewStyle

})
