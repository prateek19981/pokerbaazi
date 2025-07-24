import { HEADER_HEIGHT } from '@constants'
import { colors, fonts, palette } from '@theme'
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'

export const YESTERDAY_GRADIENT_COLORS: string[] = [colors.palette.transparent, colors.palette.black2820, colors.palette.transparent]

export const FILTER_SELECTED_COLOR = colors.palette.white
export const FILTER_NOT_SELECTED_COLOR = colors.palette.gre7A7
export const FILTER_DISABLED_COLOR = colors.palette.black212

export const HEADER_OVERFLOW_HEIGHT = 300
export const LOGO_GROUP_HEIGHT = 152
export const NPS_HEADER_HEIGHT = 100
export const TOUR_ITEM_HEIGHT = 328

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  ScreenHeaderContainer: {
    zIndex: 20,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  NPSContainer: {
    width: '100%',
    alignItems: 'center'
  } as ViewStyle,

  NPSImage: {
    height: 80,
    width: 80
  } as ImageStyle,

  NPSText: {
    color: colors.palette.white,
    letterSpacing: 1.8,
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  WinnerGradientText: {
    height: 39,
    width: 279,
    marginTop: 12
  } as ImageStyle,

  NPSHeaderTitle: {
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,

  NPSLogoWrapperStyle: {
    zIndex: 10,
    height: 152,
    width: '100%',
    position: 'absolute',
    top: HEADER_HEIGHT
  } as ViewStyle,

  AnimatedLogoUnderlayStyle: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: LOGO_GROUP_HEIGHT + HEADER_HEIGHT
  } as ViewStyle,

  FilterGroupWrapperStyle: {
    position: 'absolute',
    top: 152 + HEADER_HEIGHT,
    zIndex: 10,
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center'
  } as ViewStyle,

  FilterGroupScrollWrapper: {
    width: '100%',
    backgroundColor: palette.black00
  } as ViewStyle,

  ErrorContainerStyle: {
    paddingBottom: 0,
    top: -50
  } as ViewStyle,

  ErrorImage: {
    height: 124,
    width: 124
  } as ImageStyle,

  ErrorDetailStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,

  ErrorInfoStyle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey242
  } as TextStyle,

  ActionText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  ButtonStyle: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8
  } as ViewStyle,

  Loading: {
    flex: 1,
    top: -50
  } as ViewStyle,

  CardCont: {
    marginBottom: 16
  } as ViewStyle,

  FilterWrapper: {
    zIndex: 20
  } as ViewStyle
})
