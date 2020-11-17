import { StyleSheet, ViewStyle } from 'react-native'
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
    ...StyleSheet.absoluteFillObject
  },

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
    bottom: 15,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: colors.palette.blue,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
    zIndex: 5
  },

  OpenTableText: {
    color: colors.palette.white,
    textAlign: 'center'
  }

})
