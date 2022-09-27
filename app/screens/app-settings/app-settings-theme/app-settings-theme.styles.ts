import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const CARD_MARGIN_HORIZONTAL = 16
const CARD_PADDING_HORIZONTAL = 10
const IMAGE_MARGIN_HORIZONTAL = 16
const DEVICE_IMAGE_WIDTH = (
  Device.screenWidth -
  (CARD_MARGIN_HORIZONTAL * 2) -
  (CARD_PADDING_HORIZONTAL * 2) -
  (IMAGE_MARGIN_HORIZONTAL * 6)
) / 3
const IMAGE_WIDTH = DEVICE_IMAGE_WIDTH > 90 ? 90 : DEVICE_IMAGE_WIDTH
const IMAGE_HEIGHT = IMAGE_WIDTH * 812 / 375

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  ThemeSection: {
    marginTop: 20,
  } as ViewStyle,

  CardViewNew: {
    paddingHorizontal: CARD_PADDING_HORIZONTAL,
    paddingVertical: 10,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    flexDirection: 'row',
    borderRadius: 20,
  } as ViewStyle,

  FlatListContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  AppThemeItemContainerNew: {
    flexDirection: 'column',
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  AppThemeImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
  } as ImageStyle,

  AppThemeImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 16,
    marginHorizontal: IMAGE_MARGIN_HORIZONTAL,
  } as ViewStyle,

  AppThemeImageActive: {
    borderWidth: 2,
    borderColor: colors.palette.blueE7
  },

  AppThemeImageInActive: {

  },

  CheckBoxContainer: {
    width: 26,
    height: 26,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5
  } as ViewStyle,

  CheckBoxContainerActive: {
    borderColor: colors.palette.blueE7,
    backgroundColor: colors.palette.blueE7,
  } as ViewStyle,

  CheckBoxContainerInActive: {
    borderColor: isDark ? colors.palette.grey838383 : colors.palette.greyCC,
  } as ViewStyle,

  CheckBoxImage: {
    height: 18,
    width: 18,
    opacity: 0,
  } as ImageStyle,

  CheckBoxActiveImage: {
    height: 18,
    width: 18,
    opacity: 1,
  } as ImageStyle,

  ThemeTitleTextContainer: {
    height: 46,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ThemeTitleText: {
    color: colors.inverseBlackWhiteColor,
    textAlign: 'center',
    fontSize: 15,
    fontFamily: fonts.regular,
  } as TextStyle
})
