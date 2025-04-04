import { Device } from '@utils'
import { colors, fonts, palette } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ScreenContainer: { flex: 1, width: '100%', backgroundColor: colors.palette.black0F },
  HeaderContainer: {
    backgroundColor: palette.black00
  },

  FeaturedCategory: {
    borderRadius: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black0F
  } as ViewStyle,
  FeaturedCategoryLearnNew: {
    borderRadius: 12,
    flex: 1,
    backgroundColor: colors.palette.black0F,
    padding: 8
  } as ViewStyle,

  GradientStyle: { flex: 1, borderRadius: 12, padding: 1 },

  TransparentFeaturedCategory: {
    backgroundColor: palette.transparent, borderWidth: 0
  },

  FeaturedCategoryLearn: {
    borderRadius: 12,
    flex: 1,
    padding: 8,
    backgroundColor: colors.palette.white29,
    borderWidth: 0.5,
    borderColor: colors.palette.greyBorderE6,
    overflow: 'hidden'
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12 * WIDTH_SCALE
  } as ViewStyle,

  ContentContainer: { gap: 12 * WIDTH_SCALE } as ViewStyle,

  CategoryImageContainer: {
    width: 110 * WIDTH_SCALE,
    height: 96 * WIDTH_SCALE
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
    width: '100%', height: '100%'
  } as ImageStyle,
  ScrollContainer: { flex: 1, width: Device.windowWidth, paddingHorizontal: 16, paddingTop: 16, backgroundColor: palette.black0F },

  SectionContainer: { width: Device.windowWidth, paddingHorizontal: 16, marginBottom: 24 },

  TagSection: { gap: 8, marginBottom: 32, flexDirection: 'row', flexWrap: 'wrap' } as ViewStyle,

  GridContainer: {
  },

  CategoryContainer: { flex: 1, gap: 12 },

  ViewAll: {
    backgroundColor: palette.white008,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 16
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
    fontFamily: fonts.bold,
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

  TitleText: { fontSize: 12, fontFamily: fonts.medium, lineHeight: 16, color: palette.white, marginTop: 4 } as TextStyle
})