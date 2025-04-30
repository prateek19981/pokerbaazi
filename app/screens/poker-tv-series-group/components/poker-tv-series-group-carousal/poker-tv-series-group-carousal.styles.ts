import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  CarousalContainer: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden'
  } as ViewStyle,
  DividerStyle: {
    backgroundColor: colors.palette.greyA33,
    height: 2
  } as ViewStyle,
  Container: {
    marginBottom: 24
  },
  PaginationDotStyle: {
    marginHorizontal: 5,
    marginBottom: 24
  },
  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 8,
    left: 0,
    right: 0
  } as ViewStyle,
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
  CarouselImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,
  BackArrow: { transform: [{ rotate: '180deg' }] } as ImageStyle,
  BackArrowContainer: { zIndex: 1, top: 50, left: 16, position: 'absolute' } as ViewStyle
})
