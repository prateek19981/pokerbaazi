import { Device } from '@utils'
import { colors, fonts, palette } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ButtonTextStyle: {
    fontSize: 12,
    color: colors.palette.greyE9E,
    fontFamily: fonts.medium,
    textAlign: 'left',
    lineHeight: 16
  } as TextStyle,

  ButtonBorder: {
    width: 1,
    borderWidth: 0.5,
    marginVertical: 8,
    borderColor: colors.palette.yellowFFD59,
    opacity: 0.1,
    marginHorizontal: 16
  },

  ExpandableButtonStyle: {
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: (WIDTH - 32) / 2 - 8,
    flex: 1,
    backgroundColor: colors.palette.blueW8
  } as ViewStyle,

  TagButtonStyle: {
    borderRadius: 12,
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

  GradientStyle: { flex: 1, borderRadius: 12, padding: 1 },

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
    width: 110 * WIDTH_SCALE,
    height: 96 * WIDTH_SCALE
  } as ViewStyle,

  ThumbnailStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalViewContainer: {
    width: WIDTH,
    height: 632 * HEIGHT_SCALE,
    paddingTop: 12,
    backgroundColor: colors.palette.black0F,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24
  } as ViewStyle,

  Nudge: {
    backgroundColor: palette.grey646,
    height: 4,
    marginBottom: 10,
    width: 53,
    borderRadius: 4,
    alignSelf: 'center'
  },

  ContentContainerStyle: {
    flex: 1,
    gap: 16
  } as ViewStyle,

  ColumnWrapperStyle: {
    gap: 16
  } as ViewStyle,

  IconStyle: {
    padding: 3,
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    margin: 8
  } as ViewStyle,

  PlayerIconStyle: {
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    margin: 8,
    overflow: 'hidden',
    width: 24 * WIDTH_SCALE,
    height: 24 * WIDTH_SCALE
  } as ViewStyle,

  TagIconStyle: {
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    marginLeft: 4,
    marginVertical: 4
  } as ViewStyle,

  IconImage: {
    width: 24 * WIDTH_SCALE,
    height: 24 * WIDTH_SCALE
  } as ImageStyle,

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

  ScrollContainer: {
    flex: 1
  } as ViewStyle,

  ScrollContentContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  SectionContainer: {
    marginBottom: 32
  } as ViewStyle,

  TagSection: {
    gap: 8,
    marginBottom: 32,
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
  } as TextStyle,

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

  RedDotIcon: {
    height: 12,
    width: 12,
    position: 'absolute',
    right: 4,
    top: 4
  } as ImageStyle
})
