import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ImageStyle, ViewStyle, TextStyle } from 'react-native'

const IMAGE_RATIO = 1144 / 1352
const IMAGE_WIDTH = Device.screenWidth * 0.84
const IMAGE_HEIGHT = IMAGE_WIDTH * IMAGE_RATIO

export const styles = StyleSheet.create({
  WinnerItemView: {
    alignSelf: 'center',
    alignItems: 'center',
    overflow: Device.isAndroid ? 'hidden' : 'visible', // Shadow is not visible for ios on overflow hide
  } as ViewStyle,

  WinnerTestimonialText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginTop: 20,
    marginLeft: 15,
  } as TextStyle,

  TestimonialImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    borderRadius: 12,
    overflow: 'hidden',
  } as ImageStyle,

  PageView: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: colors.palette.primaryColor,
    marginRight: 5,
    borderColor: colors.palette.primaryColor,
  } as ViewStyle,

  ActiveDot: {
    backgroundColor: colors.palette.blue9C,
    borderWidth: 0.5,
  } as ViewStyle,

  PaginationWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DotBorderWidth: {
    borderWidth: 0.5,
  } as ViewStyle,

  InactiveSnapDot: {
    backgroundColor: colors.palette.primaryColor,
    borderWidth: 0
  } as ViewStyle,

  ActiveSnapDot: {
    backgroundColor: colors.palette.blue9C,
    borderWidth: 1
  } as ViewStyle,
})
