import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, ViewStyle } from 'react-native'

const bannerWidth = Device.screenWidth - 100

export const makeStyles = createStyleSheet((colors) => ({
  AicBanners: {
    paddingBottom: 16
  } as ViewStyle,

  VerticalLines: {
    marginHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FirstLine: {
    backgroundColor: colors.palette.black020,
    height: 5,
    width: 1,
    marginHorizontal: 2
  },
  SecondLine: {
    backgroundColor: colors.palette.black020,
    height: 9,
    width: 1,
    marginHorizontal: 2
  },
  ThirdLine: {
    backgroundColor: colors.palette.black020,
    height: 13,
    width: 1,
    marginHorizontal: 2
  },

  HeaderRow: {
    marginVertical: 32,
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderText: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.semibold,
    letterSpacing: 1.12
  },
  HeaderGradient: {
    height: 1,
    flex: 1
  },

  RightPart: {
    transform: [{ rotateZ: '180deg' }],
    flexDirection: 'row',
    alignItems: 'center'
  },

  CarouselStyle: {
    width: bannerWidth,
    alignItems: 'center',
    justifyContent: 'center'
  },

  BannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    overflow: 'hidden'
  },

  BannerImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  BannerView: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.palette.whiteFBF,
    width: bannerWidth,
    paddingTop: 64
  },

  BannerText: {
    color: colors.palette.goldAE,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 16
  },

  BannerHeaderText: {
    color: colors.palette.goldAE,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 14
  },

  BannerHeaderTextContainer: {
    position: 'absolute',
    top: 24,
    width: bannerWidth
  },

  BannerImageView: {
    borderRadius: 20,
    overflow: 'hidden'
  },

  BannerStyle: {
    flex: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: (342 / 296) * (Device.screenWidth - 100),
    width: Device.screenWidth - 100
  } as ImageStyle,

  BannerImageStyle: {
    height: 60,
    width: 60
  } as ImageStyle,

  BannerLottieStyle: {
    flex: 1,
    height: 70,
    width: 70
  } as ImageStyle,

  ImageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center'
  }
}))
