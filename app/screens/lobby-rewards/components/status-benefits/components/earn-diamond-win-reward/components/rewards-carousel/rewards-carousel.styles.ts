import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Dimensions.get('window').width

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.34,
}

export const styles = StyleSheet.create({

  CardViewContainer: {
    width: 131,
    height: 182,
    backgroundColor: colors.palette.greyEE,
    borderRadius: 4,
    paddingHorizontal: 7,
    alignItems: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  TopArrow: {
    position: 'absolute',
    top: 2,
    right: 3,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.palette.grey03,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  } as ViewStyle,

  CardViewGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 4,
    alignItems: 'center',
  } as ViewStyle,

  ProductImageContainer: {
    paddingTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: 85,
    height: 85,
    overflow: 'hidden'
  } as ViewStyle,

  ProductImage: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  ProductText1: {
    fontFamily: fonts.medium,
    fontSize: 10,
    marginTop: 13
  } as TextStyle,

  ProductText2: {
    fontFamily: fonts.regular,
    fontSize: 8,
    marginTop: 4
  } as TextStyle,

  ButtonContainer: {
    flexDirection: 'row',
    marginHorizontal: 13,
    justifyContent: 'space-between',
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

  RewardsPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    width: 44,
    height: 17
  } as ViewStyle,

  DiamondIcon: {
    width: 12,
    height: 10
  } as ImageStyle,

  ProductPointsText: {
    fontFamily: fonts.bold,
    fontSize: 8,
    marginLeft: 5
  } as TextStyle,

  ClaimButton: {
    marginLeft: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 32,
    width: 50,
    height: 20
  } as ViewStyle,

  ClaimButtonText: {
    fontFamily: fonts.medium,
    fontSize: 9,
    color: colors.palette.black5F
  } as TextStyle,

  PaginationContainer: {
    paddingTop: 24
  } as ViewStyle,

  MainCarouselContent: {
    // paddingHorizontal: (Device.screenWidth - mainCarousel.itemWidth) / 2,
    backgroundColor: colors.palette.blackFF,
    // marginHorizontal: 14
    // marginHorizontal: 14
  } as ViewStyle,

  MainCarousel: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: colors.palette.green04
  } as ViewStyle,

})
