import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const SECONDARY_BANNER_MARGIN_HORIZONTAL = 20
export const SECONDARY_BANNER_WIDTH = Device.screenWidth - (2 * SECONDARY_BANNER_MARGIN_HORIZONTAL)
export const SECONDARY_BANNER_HORIZONTAL_WIDTH = 280

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue92A,
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.palette.transparent,
    opacity: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  } as ViewStyle,

  BannerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 70,
  } as ViewStyle,

  SecondaryBanner: {
    resizeMode: 'contain',
    marginHorizontal: SECONDARY_BANNER_MARGIN_HORIZONTAL,
    marginBottom: 20,
  } as ImageStyle,

  SecondaryBannerHorizontal: {
    resizeMode: 'contain',
    marginLeft: SECONDARY_BANNER_MARGIN_HORIZONTAL,
    marginBottom: 20,
  } as ImageStyle,

  CountDownContainer: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },

  CountDownHeader: {
    color: colors.palette.yellowE2,
    fontSize: 16,
    fontFamily: fonts.bold
  },

  PrimaryCTAButton: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: 200,
    height: 40,
    backgroundColor: colors.palette.yellowE2,
    borderRadius: 50,
    marginVertical: 20
  },
  PrimaryCTAText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular
  },
  Banner: {
    height: 200,
    marginHorizontal: 20
  },

  BannerScrollableContainer: {
    flex: 1,
    marginVertical: 8,
  } as ViewStyle,

  BannerScrollableView: {
    marginRight: 20,
  } as ViewStyle,

  BannerMainTitle: {
    color: colors.palette.white,
    fontSize: 18,
    marginHorizontal: SECONDARY_BANNER_MARGIN_HORIZONTAL,
    marginVertical: 4,
  } as TextStyle,

  BannerSubTitle: {
    color: colors.palette.whiteAD,
    fontSize: 14,
    marginHorizontal: SECONDARY_BANNER_MARGIN_HORIZONTAL,
    marginBottom: 10,
  } as TextStyle,

})
