import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CarouselContainer: {
    backgroundColor: colors.palette.white008,
    marginBottom: 24,
    paddingBottom: 24
  } as ViewStyle,

  HeaderMT: {
    paddingTop: 24
  } as ViewStyle,

  Header: {
    marginVertical: 16
  } as ViewStyle,

  HeaderText: {
    marginLeft: 16,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.regular,
    color: colors.palette.greyF2
  } as TextStyle,

  CarouselCardContainer: {
    marginHorizontal: 16
  } as ViewStyle,

  SectionBanner: {
    backgroundColor: colors.palette.white008,
    borderRadius: 16,
    overflow: 'hidden',
    aspectRatio: 1,
    borderWidth: 0.5,
    borderColor: colors.palette.black8004
  } as ViewStyle,

  SectionBannerShadow: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  } as ViewStyle,

  ScheduleBannerTitle: {
    marginVertical: 16,
    fontSize: 12,
    color: colors.palette.greyA6A,
    fontWeight: '400',
    fontFamily: fonts.regular,
    paddingRight: 35
  } as TextStyle,

  CarouselImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24
  } as ImageStyle,

  PaginationActiveDot: {
    backgroundColor: colors.palette.white,
    height: 6,
    width: 6,
    borderRadius: 6,
    marginHorizontal: 2
  } as ViewStyle,

  PaginationInActiveDot: {
    backgroundColor: colors.palette.grey16,
    height: 6,
    width: 6,
    borderRadius: 6,
    marginHorizontal: 2
  } as ViewStyle,

  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 24,
    left: 0,
    right: 0
  } as ViewStyle
})
