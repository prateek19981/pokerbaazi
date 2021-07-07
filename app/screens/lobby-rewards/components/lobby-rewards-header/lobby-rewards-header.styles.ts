import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../utils/device'

export const Carousel = {
  width: Device.screenWidth,
  height: 130,
  marginTop: 0,
}

export const CommonStyles = StyleSheet.create({
  Center: {
    alignItems: 'center'
  } as ViewStyle,

  RowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
})

export const styles = StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.palette.whiteFC,
    marginBottom: 6
  } as ViewStyle,

  Ellipse: {
    height: 189,
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
    marginBottom: 10,
    overflow: 'hidden'
  } as ViewStyle,

  EllipseGradient: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  ShareIcon: {
    alignItems: 'flex-end',
  } as ImageStyle,

  DiamondIcon: {
    height: 24,
    width: 34,
    marginRight: 5
  } as ViewStyle,

  DiamondValue: {
    fontFamily: fonts.bold,
    fontSize: 34,
    color: colors.palette.white,
  } as TextStyle,

  TotalDiamondsText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.greyEE,
    lineHeight: 19,
    marginRight: 10
  } as TextStyle,

  EllipseBGImage: {
    width: '100%',
    height: '70%',
  } as ImageStyle,

  ExclusiveBenefitsContainer: {
    // flex: 1,
    flexDirection: 'row',
    paddingLeft: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  OverViewExclusiveTextContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  OverViewText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.palette.blackFF,
    paddingRight: 13
  } as TextStyle,

  ExclusiveBenefitsTextContainer: {
    width: 170,
    height: 27,
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 0.5
  } as ViewStyle,

  ExclusiveBenefitsGradient: {
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  ExclusiveBenefitsText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle,

  ViewAllText: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.palette.blue04,
    marginRight: 13
  } as TextStyle,

  Card: {
    // backgroundColor: colors.palette.green59,
    paddingTop: 10,
    paddingBottom: 14,
    paddingLeft: 16
  } as ViewStyle,

  CardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: colors.palette.red,
    // paddingTop: 13,
    // paddingBottom: 20,
    height: 95,
    width: 95,
    marginBottom: 18,
  } as ViewStyle,

  // CarouselItem: {
  //   backgroundColor: colors.palette.white,
  //   // marginRight: 10,
  //   borderRadius: 5,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // } as ViewStyle,

  IconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.grayF6
  } as ViewStyle,

  CarouselImage2: {
    width: 30,
    height: 30,
  } as ImageStyle,

  CarouselImage1: {
    width: 33,
    height: 24,
  } as ImageStyle,

  CarouselLabel: {
    marginTop: 6,
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.black32,
    textAlign: 'center'
  } as TextStyle,

  TinyCarouselImagePlaceholder: {
    width: 42,
    height: 42,
    borderRadius: 4
  } as ImageStyle,
})
