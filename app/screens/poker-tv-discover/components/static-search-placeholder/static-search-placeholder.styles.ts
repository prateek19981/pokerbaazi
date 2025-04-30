import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  SectionContainer: {
    marginBottom: 8
  } as ViewStyle,

  TagSection: {
    gap: 8,
    marginBottom: 24,
    flexDirection: 'row',
    flexWrap: 'wrap'
  } as ViewStyle,

  GridContainer: {
    marginBottom: 32
  } as ViewStyle,

  CategoryContainer: {
    flex: 1,
    gap: 12 * WIDTH_SCALE
  } as ViewStyle,

  ViewAll: {
    backgroundColor: colors.palette.white008,
    paddingHorizontal: 12,
    paddingVertical: 4,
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
    fontWeight: '800',
    opacity: 0.12,
    position: 'absolute',
    top: 0,
    right: 8
  } as TextStyle,

  TitleTextLearn: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.white,
    marginTop: 4
  } as TextStyle,

  ContentContainerStyle: {
    flex: 1
  } as ViewStyle,

  ColumnWrapperStyle: {
    gap: 16
  } as ViewStyle,

  PlayerIconStyle: {
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    margin: 8,
    overflow: 'hidden',
    width: 24 * WIDTH_SCALE,
    height: 24 * WIDTH_SCALE
  } as ViewStyle,

  PlayerIconImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  TextContainer: {
    marginRight: 8,
    flex: 1
  } as ViewStyle,

  TagsTextContainer: {
    margin: 8
  } as ViewStyle,

  ButtonTextStyle: {
    fontSize: 12,
    color: colors.palette.greyE9E,
    fontFamily: fonts.medium,
    textAlign: 'left',
    lineHeight: 16
  } as TextStyle,

  ExpandableButtonStyle: {
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: (Device.screenWidth - 32) / 2 - 8,
    flex: 1,
    backgroundColor: colors.palette.blueW8,
    marginBottom: 16
  } as ViewStyle,

  TagButtonStyle: {
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blueW8
  } as ViewStyle,

  FeaturedCategory: {
    borderRadius: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black0F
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
  } as ViewStyle,

  TransparentFeaturedCategory: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12 * WIDTH_SCALE
  } as ViewStyle,

  CategoryImageContainer: {
    width: 158 * WIDTH_SCALE,
    height: 104 * WIDTH_SCALE
  } as ViewStyle,

  CategoryImageContainerLearn: {
    width: 40 * WIDTH_SCALE,
    height: 40 * WIDTH_SCALE,
    backgroundColor: colors.palette.white004,
    padding: 8,
    borderRadius: 8,
    marginBottom: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ThumbnailStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle
})
