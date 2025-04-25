import { HEADER_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
export const YESTERDAY_GRADIENT_COLORS = [colors.palette.transparent, colors.palette.black2820, colors.palette.transparent]

export const FILTER_SELECTED_COLOR = colors.palette.white
export const FILTER_NOT_SELECTED_COLOR = colors.palette.gre7A7
export const FILTER_DISABLED_COLOR = colors.palette.black212

export const HEADER_OVERFLOW_HEIGHT = 300
export const LOGO_GROUP_HEIGHT = 152
export const NPS_HEADER_HEIGHT = 200
export const TOUR_ITEM_HEIGHT = 328

export const styles = StyleSheet.create({
  // main style
  Container: { flex: 1, backgroundColor: colors.palette.black00 },
  ScreenHeaderContainer: { zIndex: 20, backgroundColor: colors.palette.transparent },
  NPSContainer: { width: '100%', alignItems: 'center' },
  NPSImage: { height: 80, width: 80 },
  NPSText: { color: colors.palette.white, letterSpacing: 1.8, fontSize: 18, fontFamily: fonts.semibold },
  WinnerGradientText: { height: 39, width: 279, marginTop: 12 },
  NPSHeaderTitle: { color: colors.palette.white, fontSize: 16 },
  NPSLogoWrapperStyle: { zIndex: 10, height: 152, width: '100%', position: 'absolute', top: HEADER_HEIGHT },
  AnimatedLogoUnderlayStyle: { position: 'absolute', top: 0, width: '100%', height: LOGO_GROUP_HEIGHT + HEADER_HEIGHT },
  FilterGroupWrapperStyle: {
    position: 'absolute',
    top: 152 + HEADER_HEIGHT,
    zIndex: 10,
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center'
  },
  FilterGroupScrollWrapper: { width: '100%' },
  ErrorContainerStyle: {
    paddingBottom: 0
  },
  ErrorImage: {
    height: 124,
    width: 124
  },

  ErrorDetailStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20
  },

  ErrorInfoStyle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey242
  },

  ActionText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  },

  ButtonStyle: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8
  }
})
