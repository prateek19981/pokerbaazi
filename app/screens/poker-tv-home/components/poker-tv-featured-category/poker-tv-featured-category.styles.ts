import { Device } from '@utils'
import { colors, fonts, palette } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({

  FeaturedCategory: {
    borderRadius: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black0F
  } as ViewStyle,

  GradientStyle: { flex: 1, borderRadius: 12, padding: 1 },

  TransparentFeaturedCategory: {
    backgroundColor: palette.transparent, borderWidth: 0
  },

  RowContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12 * WIDTH_SCALE
  } as ViewStyle,

  CategoryImageContainer: {
    width: 110 * WIDTH_SCALE,
    height: 96 * WIDTH_SCALE
  } as ViewStyle,

  ThumbnailStyle: {
    width: '100%', height: '100%'
  } as ImageStyle,

  ContentContainerStyle: { flex: 1, gap: 16 } as ViewStyle,

  ColumnWrapperStyle: { gap: 16 } as ViewStyle,

  SectionContainer: { width: Device.windowWidth, paddingHorizontal: 16, marginBottom: 24 },

  GridContainer: {},

  CategoryContainer: { gap: 12 * WIDTH_SCALE },

  ViewAll: {
    backgroundColor: palette.white008,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    borderRadius: 8
  } as ViewStyle,

  ViewAllText: {
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 24,
    fontFamily: fonts.medium,
    textAlign: 'center'
  }as TextStyle,

  TitleContainer: {
    marginBottom: 16
  } as ViewStyle,

  SectionTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  IndexStyle: {
    color: colors.palette.greyD9,
    fontSize: 32,
    fontFamily: fonts.semibold,
    opacity: 0.12,
    position: 'absolute',
    bottom: 0,
    right: 4
  } as TextStyle
})
