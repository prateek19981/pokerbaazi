import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black0F
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    backgroundColor: colors.palette.black0F,
    paddingHorizontal: 16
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

  SearchAndBlurContainer: {
    paddingHorizontal: 16,
    height: 40,
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16
  } as ViewStyle,

  SearchContainer: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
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

  ItemContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ImageContainer: {
    borderRadius: 40,
    width: 70 * WIDTH_SCALE,
    height: 70 * WIDTH_SCALE,
    borderWidth: 0.5,
    borderColor: colors.palette.white12,
    backgroundColor: colors.palette.grey373,
    marginBottom: 4,
    overflow: 'hidden'
  } as ViewStyle,

  ProfileImageStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  NameStyle: {
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 12,
    color: colors.palette.greyBDB,
    textAlign: 'center'
  } as ViewStyle,

  PlayerNameContainer: {
    width: 70 * WIDTH_SCALE
  } as ViewStyle,

  NoResultContainer: {
    padding: 16,
    flexDirection: 'row',
    backgroundColor: colors.palette.white004,
    borderRadius: 12
  } as ViewStyle,

  NoResultImageContainer: {
    width: 32,
    height: 32,
    marginRight: 8
  } as ViewStyle,

  NoResultImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  } as ImageStyle,

  NoResultTextContainer: {
    width: 256
  } as ViewStyle,

  NoResultText: {
    color: colors.palette.greyF29,
    fontSize: 12
  } as ViewStyle,

  NoResultHighlightedText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,
  ContentContainerStyle: {
    gap: 24 * WIDTH_SCALE,
    paddingVertical: 16
  } as ViewStyle,
  ColumnWrapperStyle: {
    gap: 16 * WIDTH_SCALE,
    alignItems: 'flex-start'
  } as ViewStyle
})
