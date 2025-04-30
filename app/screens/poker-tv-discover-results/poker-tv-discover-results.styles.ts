import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ParentContainer: {
    flex: 1
  } as ViewStyle,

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
    paddingLeft: 12,
    flex: 1,
    marginVertical: 8,
    overflow: 'hidden'
  } as ViewStyle,

  InputTextStyle: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 24
  } as TextStyle,

  SearchInputContainer: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: colors.palette.white,
    width: '100%',
    backgroundColor: colors.palette.black00,
    borderRadius: 8
  } as ViewStyle,

  ClearSearchContainer: {
    paddingLeft: 8,
    paddingVertical: 8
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
    flex: 1
  } as ViewStyle,

  ContentContainer: {
    paddingBottom: 80,
    paddingHorizontal: 16
  } as ViewStyle,

  ColumnWrapperStyle: {
    flex: 1,
    width: Device.windowWidth,
    gap: 16 * WIDTH_SCALE
  } as ViewStyle,

  FiltersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 24
  } as ViewStyle,

  FilterButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderColor: colors.palette.grey646,
    borderWidth: 1,
    borderRadius: 8,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SelectedFilterButton: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  FilterText: {
    color: colors.palette.grey646,
    fontSize: 12
  } as TextStyle,

  SelectedFilterText: {
    color: colors.palette.black212,
    fontFamily: fonts.medium
  } as TextStyle,

  FiltersContentContainer: {
    paddingLeft: 16,
    paddingRight: 8,
    paddingTop: 16,
    paddingBottom: 24
  } as ViewStyle,

  SingleFilterContainer: {
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: palette.grey646,
    backgroundColor: palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Filter: {
    color: palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  SingleFilterSelectedContainer: {
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: palette.white,
    backgroundColor: palette.white,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FilterSelected: {
    fontFamily: fonts.medium,
    color: palette.black212,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  NoResultContainer: {
    padding: 16,
    marginTop: 16,
    flexDirection: 'row',
    backgroundColor: colors.palette.white004,
    borderRadius: 12
  } as ViewStyle,

  NoResultImageContainer: {
    width: 32 * WIDTH_SCALE,
    height: 32 * WIDTH_SCALE,
    marginRight: 8
  } as ViewStyle,

  NoResultImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  } as ImageStyle,

  NoResultTextContainer: {
    width: 256 * WIDTH_SCALE,
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,

  NoResultText: {
    color: colors.palette.greyF29,
    fontSize: 12
  } as TextStyle,

  NoResultHighlightedText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    flexShrink: 1
  } as TextStyle,

  ButtonContainer: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 0,
    marginBottom: 50
  } as ViewStyle,

  BackToTopButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.grey373,
    borderWidth: 0.5,
    borderColor: colors.palette.grey646,
    flexDirection: 'row',
    paddingHorizontal: 16,
    height: 32,
    borderRadius: 32,
    overflow: 'hidden'
  } as ViewStyle,

  IconStyle: {
    transform: [{ rotate: '270deg' }]
  } as ViewStyle,

  BackToTopButtonText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginRight: 4
  } as TextStyle

})
