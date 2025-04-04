import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Line: {
    backgroundColor: colors.palette.blue1D2,
    height: 2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginVertical: 12,
    opacity: 0.5
  } as ViewStyle,
  ListContainer: { marginVertical: 5 } as ViewStyle,
  ListContentContainer: { paddingLeft: 16 } as ViewStyle,
  ListShortsContentContainer: { paddingHorizontal: 16 } as ViewStyle,
  ShortsThumbnailContainer: {
    marginLeft: 0,
    marginRight: 16,
    marginTop: 0,
    width: Device.windowWidth * 0.33
  } as ViewStyle,
  ShortsThumbnailImage: {
    width: Device.windowWidth * 0.33,
    height: Device.windowWidth * 0.59
  } as ImageStyle,
  MediaContainer: {
    paddingTop: 16
  } as ViewStyle,
  ItemSeparator: { width: 12 } as ViewStyle,
  MediaBackgroundContainer: {
    width: Device.screenWidth,
    paddingBottom: 16,
    marginBottom: 24,
    height: 'auto'
  } as ImageStyle,
  MediaContainerWithoutBackground: {
    width: Device.screenWidth,
    marginBottom: 24,
    height: 'auto'
  } as ImageStyle,
  HeaderContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    justifyContent: 'center'
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,
  HeaderLeftParent: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 18,
    lineHeight: 24,
    color: colors.palette.white,
    fontWeight: '700'
  } as TextStyle,
  TitleHead: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.greyA6A,
    fontWeight: '500'
  } as TextStyle,

  HeaderArrow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    borderRadius: 24,
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  SubTitle: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle,
  HeaderIconStyle: {
    width: 36,
    aspectRatio: 1
  } as ImageStyle,
  ImageParent: {
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
    padding: 6,
    backgroundColor: palette.grey08
  } as ViewStyle
})
