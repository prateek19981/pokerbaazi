import { colors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CarouselContainer: {
    alignItems: 'center',
    marginBottom: 24
  } as ViewStyle,

  SectionBanner: {
    backgroundColor: colors.palette.white008,
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,
  SectionIntoBanner: {
    backgroundColor: colors.palette.white008,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  SectionStroke: {
    // borderWidth: 0.5,
    borderColor: colors.palette.black8004
  } as ViewStyle,

  SectionBottomStroke: {
    borderRadius: 0,
    borderBottomWidth: 0,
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
    marginLeft: 16,
    marginTop: 16,
    fontSize: 16,
    color: colors.palette.grey646,
    fontWeight: '600'
  } as TextStyle,

  CarouselImage: {
    width: '100%',
    height: '100%'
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
    bottom: 12,
    left: 0,
    right: 0
  } as ViewStyle
})
