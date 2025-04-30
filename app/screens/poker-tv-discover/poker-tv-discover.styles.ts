import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black0F
  } as ViewStyle,

  SearchBoxContainer: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  SearchBox: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 6,
    marginBottom: 16
  } as ViewStyle,

  ListContentContainer: {
    flexGrow: 1,
    paddingTop: 10
  } as ViewStyle,

  LoaderContainer: StyleSheet.absoluteFill as ViewStyle,

  ListContainer: {
    flex: 1,
    paddingBottom: 40,
    backgroundColor: colors.palette.black0F
  } as ViewStyle,

  SearchBoxStyle: {
    borderLeftWidth: 0
  } as ViewStyle,

  InputTextStyle: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14
  } as TextStyle,

  SearchInputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

  ErrorDetail: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04
  } as TextStyle,

  ErrorInfo: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle,

  Flatlist: {
    flexGrow: 1,
    paddingHorizontal: 16
  } as ViewStyle,

  ContentContainer: {
    paddingTop: 16,
    paddingBottom: 40
  } as ViewStyle,
  ContentContainerNoData: {
    paddingBottom: 40
  },

  ScrollContainer: {
    flex: 1
  } as ViewStyle,

  ScrollContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 24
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
    backgroundColor: colors.palette.white008,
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
    width: 110 * WIDTH_SCALE,
    height: 96 * WIDTH_SCALE
  } as ViewStyle,

  ThumbnailStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  SuggestionThumbnail: {
    width: 32,
    height: 32,
    backgroundColor: colors.palette.white008,
    borderRadius: 4,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 4
  } as ViewStyle,

  SuggestionThumbnailVideos: {
    width: 32,
    height: 32,
    backgroundColor: colors.palette.white008,
    borderRadius: 4,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,
  PlayIcon: { width: '100%', height: '100%', resizeMode: 'contain' } as ImageStyle,
  SuggestionThumbnailImage: { width: '100%', height: '100%', resizeMode: 'contain' } as ImageStyle,
  SuggestionThumbnailImageContainer: { borderRadius: 4, width: 24, height: 24, overflow: 'hidden' } as ViewStyle,
  SuggestionContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 16
  } as ViewStyle,

  SuggestionTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  SuggestionText: {
    flex: 1,
    fontSize: 14,
    color: colors.palette.white
  } as ViewStyle,

  ArrowContainer: {
    width: 24,
    height: 24
  } as ViewStyle,

  ArrowImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  } as ImageStyle,

  SearchAndBlurContainer: {
    paddingHorizontal: 16,
    height: 40 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16
  } as ViewStyle,
  SearchContainer: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 8,
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  SearchContainerFocused: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    width: '100%',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  InputStyle: {
    flex: 1,
    color: colors.palette.white,
    marginLeft: 12,
    fontSize: 14
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6
  } as ViewStyle,

  ClearSearchContainer: {
    paddingLeft: 8,
    paddingVertical: 8
  } as ViewStyle,

  SectionHeaderContainer: {
    marginBottom: 8,
    marginTop: 8
  } as ViewStyle,

  SectionHeaderText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  } as ViewStyle,

  TagThumbnail: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: colors.palette.greyA6A
  } as ViewStyle
})
