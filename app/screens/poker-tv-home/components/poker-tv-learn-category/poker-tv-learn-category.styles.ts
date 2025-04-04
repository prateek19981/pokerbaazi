import { Device } from '@utils'
import { colors, fonts, palette } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  FeaturedCategory: {
    borderRadius: 12,
    flex: 1,
    padding: 8,
    backgroundColor: colors.palette.black0F,
    overflow: 'hidden'
  } as ViewStyle,

  FeaturedCategoryLearn: {
    borderRadius: 12,
    flex: 1,
    padding: 8,
    paddingBottom: 12,
    backgroundColor: colors.palette.black0F,
    overflow: 'hidden'
  } as ViewStyle,

  GradientStyle: {
    flex: 1,
    borderRadius: 12,
    padding: 1
  },

  TransparentFeaturedCategory: {
    backgroundColor: palette.transparent,
    borderWidth: 0
  },

  RowContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12 * WIDTH_SCALE
  } as ViewStyle,

  CategoryImageContainer: {
    width: 80 * WIDTH_SCALE,
    height: 80 * WIDTH_SCALE,
    backgroundColor: palette.white004,
    padding: 8,
    borderRadius: 16,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CategoryImageContainerLearn: {
    width: 40 * WIDTH_SCALE,
    height: 40 * WIDTH_SCALE,
    backgroundColor: palette.white004,
    padding: 8,
    borderRadius: 8,
    marginBottom: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ThumbnailStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  SectionContainer: {
    width: Device.windowWidth,
    paddingHorizontal: 16,
    marginBottom: 24
  },

  TagSection: {
    gap: 8,
    marginBottom: 32,
    flexDirection: 'row',
    flexWrap: 'wrap'
  } as ViewStyle,

  GridContainer: {},

  CategoryContainer: {
    flex: 1,
    gap: 12 * WIDTH_SCALE
  },

  ViewAll: {
    backgroundColor: palette.white008,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 16
  } as ViewStyle,

  ViewAllText: {
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 24,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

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
    fontSize: 48,
    lineHeight: 58,
    fontFamily: fonts.semibold,
    opacity: 0.12,
    position: 'absolute',
    bottom: 0,
    right: 4
  } as TextStyle,

  IndexStyleLearn: {
    color: colors.palette.greyD9,
    fontSize: 40,
    fontFamily: fonts.semibold,
    fontWeight: '800',
    opacity: 0.12,
    position: 'absolute',
    top: 0,
    right: 8
  } as TextStyle,

  TitleText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    lineHeight: 28,
    color: palette.white,
    marginBottom: 30
  } as TextStyle,

  TitleTextLearn: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    lineHeight: 16,
    color: palette.white,
    marginTop: 4
  } as TextStyle
})
