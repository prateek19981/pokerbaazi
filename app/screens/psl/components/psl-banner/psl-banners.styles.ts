import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const carousalWidth = Device.windowWidth
export const carousalHeight = 220
export const styles = StyleSheet.create({
  BannerImageContainer: {
    flex: 1,
    alignItems: 'center',
    height: carousalHeight
  } as ViewStyle,

  BannerHeading: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    lineHeight: 28
  } as TextStyle,

  BannerContainer: {
    gap: 8
  } as ViewStyle,

  BannerHeader: {
    paddingHorizontal: 16,
    gap: 8
  } as ViewStyle,

  BannerSeasons: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  CarousalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 30,
    gap: 20
  } as ViewStyle,

  CarousalImageStyle: {
    width: carousalWidth,
    borderRadius: 20
  } as ImageStyle,

  PaginationContainer: {
    height: 5,
    width: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ActiveDot: {
    width: 34,
    height: 20,
    borderRadius: 100,
    backgroundColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5
  } as ViewStyle,

  NeighbourDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    marginHorizontal: 5,
    backgroundColor: colors.palette.blue430
  } as ViewStyle,

  FarDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginHorizontal: 5,
    backgroundColor: colors.palette.blue430
  } as ViewStyle,

  ActiveText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle
})
