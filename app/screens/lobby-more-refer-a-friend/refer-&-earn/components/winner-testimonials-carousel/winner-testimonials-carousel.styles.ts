import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ImageStyle, ViewStyle, TextStyle } from 'react-native'

const IMAGE_RATIO = 1144 / 1352
const IMAGE_WIDTH = Device.screenWidth * 0.84
const IMAGE_HEIGHT = IMAGE_WIDTH * IMAGE_RATIO

const PAGINATION_DOT_SIZE = 10

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    paddingBottom: 35,
    backgroundColor: colors.palette.whiteFA,
    marginHorizontal: -16,
  } as ViewStyle,

  WinnerTestimonialText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginTop: 20,
    marginLeft: 15,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  WinnerItemView: {
    alignSelf: 'center',
    alignItems: 'center',
    overflow: Device.isAndroid ? 'hidden' : 'visible', // Shadow is not visible for ios on overflow hide
  } as ViewStyle,

  TestimonialImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    borderRadius: 12,
    overflow: 'hidden',
  } as ImageStyle,

  PaginationWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  InactiveSnapDot: {
    width: PAGINATION_DOT_SIZE,
    height: PAGINATION_DOT_SIZE,
    borderRadius: PAGINATION_DOT_SIZE / 2,
    marginRight: PAGINATION_DOT_SIZE / 2,
    backgroundColor: colors.palette.blue9C,
    borderColor: colors.palette.primaryColor,
    borderWidth: 1
  } as ViewStyle,

  ActiveSnapDot: {
    width: PAGINATION_DOT_SIZE,
    height: PAGINATION_DOT_SIZE,
    borderRadius: PAGINATION_DOT_SIZE / 2,
    marginRight: PAGINATION_DOT_SIZE / 2,
    backgroundColor: colors.palette.primaryColor,
  } as ViewStyle,
})
