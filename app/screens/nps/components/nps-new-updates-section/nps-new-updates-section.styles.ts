import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white008,
    marginBottom: 24,
  } as ViewStyle,

  ButtonsContainer: {
    marginLeft: 16,
    marginBottom: 16,
    gap: 8,
    flexDirection: 'row'
  } as ViewStyle,

  ButtonStyle: {
    width: 56,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ButtonStyleFocused: {
    width: 56,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  ButtonTextStyleFocused: {
    color: colors.palette.grey646,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  ContentContainer: {
    marginBottom: 16,
    marginRight: 16,
    borderRadius: 12,
    width: 224,
    overflow: 'hidden'
  } as ViewStyle,

  CardContainer: {
    backgroundColor: colors.palette.white004,
    flex: 1,
    height: 177
  } as ViewStyle,

  VideoBGImageContainer: {
    flex: 0.7,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: colors.palette.white008
  } as ImageStyle,

  CardTimingDetails: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginHorizontal: 8,
    paddingBottom: 8
  } as ViewStyle,

  BigPlayVideoIcon: {
    width: 32,
    height: 32
  } as ImageStyle,

  VideoDuration: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  VideoDetailsContainer: {
    flex: 0.3,
    marginHorizontal: 12,
    marginTop: 8
  } as ViewStyle,

  VideoTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle,

  VideoDurationContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white008,
    width: 34,
    height: 16,
    marginTop: 8,
    borderRadius: 4
  } as ViewStyle,

  VideoButtonText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle,

  DescriptionStyle: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    fontFamily: fonts.regular,
    maxWidth: 126
  } as TextStyle,

  ItemContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    width: 296,
    flex: 1,
    backgroundColor: colors.palette.whiteT04,
    padding: 8,
    marginBottom: 16,
    marginRight: 16,
    borderRadius: 12,
  } as ViewStyle,
  ThumbnailContainer: {
    width: 65,
    height: 65,
  }as ViewStyle,
  ThumbnailStyle: {
    width: '100%',
    height: '100%',
    borderRadius: 6
  } as ImageStyle,
  TextContainer: {
    marginLeft: 10,
    width: 200,
    flexShrink: 1,
    height: 65,
    justifyContent: 'space-around'
  } as ViewStyle,
  TitleStyle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,
  SubTextStyle: {
    color: colors.palette.greyA6A,
    fontSize: 11,
    fontFamily: fonts.regular
  }as TextStyle,
  DateStyle: {
    color: colors.palette.grey646,
    fontSize: 10,
    fontFamily: fonts.regular
  }as TextStyle,
  ReadMoreStyle: {
    color: colors.palette.blue100
  },
  DescriptionContainer: { flexDirection: 'row'} as ViewStyle,
  FlatlistContainer: { marginLeft: 16 } as ViewStyle,
  OuterContainer: {paddingRight: 16} as ViewStyle
})
