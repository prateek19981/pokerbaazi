import { fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean, THUMB_WIDTH = 44, THUMB_HEIGHT = 22) => StyleSheet.create({
  RaiseSliderContainer: {
    transform: [{ rotate: '-90deg' }],
    left: -90,
    justifyContent: 'center'
  } as ViewStyle,
  SliderContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    paddingVertical: 25
  } as ViewStyle,
  SliderBack: {
    backgroundColor: colors.palette.greyBDB,
    borderRadius: 20
  } as ViewStyle,
  SliderFront: {
    backgroundColor: colors.palette.blue066,
    borderRadius: 20,
    position: 'absolute'
  } as ViewStyle,
  Thumb: {
    left: -THUMB_WIDTH / 2,
    position: 'absolute'
  } as ViewStyle,
  VerticalThumb: {
    left: -THUMB_HEIGHT + 4
  } as ViewStyle,

  ThumbImage: {
    width: THUMB_WIDTH,
    height: THUMB_HEIGHT
  } as ImageStyle,

  RaiseThumb: {
    transform: [{ rotate: '90deg' }]
  } as ImageStyle,
  MinLabel: {
    bottom: 25 * Device.tableScale,
    position: 'absolute',
    alignItems: 'center',
    width: 50 * Device.tableScale,
    left: 10 * Device.tableScale
  } as ViewStyle,
  MinLabelText: {
    color: colors.palette.redF27,
    fontSize: 13
  } as TextStyle,
  SingleText: {
    left: 5 * Device.tableScale,
    top: 55,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,
  MaxLabel: {
    top: 25 * Device.tableScale,
    position: 'absolute',
    alignItems: 'center',
    width: 55,
    right: 5 * Device.tableScale
  } as ViewStyle,
  SingleMaxLabel: {
    top: -13
  } as ViewStyle,
  MaxLabelText: {
    color: colors.palette.green22,
    fontSize: 13
  } as TextStyle,
  NormalText: {
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,
  SliderText: {
    paddingTop: 8,
    paddingHorizontal: 16,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,
  MinimumValueText: {
    color: colors.palette.redF27,
    fontFamily: fonts.semibold
  } as TextStyle,
  MaximumValueText: {
    color: colors.palette.green22,
    fontFamily: fonts.semibold
  } as TextStyle,
  TransferSliderText: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    fontSize: 12,
    color: colors.palette.greyBDB
  } as TextStyle,
  StackTextHeader: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,
  RangeValues: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -26,
    marginHorizontal: 10
  } as ViewStyle,
  StackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16
  } as ViewStyle,
  ImageDoubleArrow: {
    width: 20,
    height: 20
  } as ImageStyle,
  CurrentStack: {
    borderRadius: 8,
    backgroundColor: colors.palette.black111,
    overflow: 'hidden',
    alignItems: 'flex-start',
    justifyContent: 'center',
    height: 72,
    flex: 1,
    paddingHorizontal: 16
  } as ViewStyle,
  StackText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 20
  } as TextStyle
})
