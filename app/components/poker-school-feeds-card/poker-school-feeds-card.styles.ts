import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    paddingBottom: 20
  } as ViewStyle,

  BGImage: {
    width: Device.screenWidth,
    height: 211,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  DetailContainer: {
    ...StyleSheet.absoluteFillObject,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  } as ViewStyle,

  LiveText: {
    backgroundColor: colors.palette.red25,
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 15,
    alignSelf: 'flex-end',
    paddingVertical: 4,
    paddingHorizontal: 9.5,
    borderRadius: 2,
    fontFamily: fonts.medium,
  } as TextStyle,

  RemainderButton: {
    borderRadius: 5,
    backgroundColor: colors.palette.white03,
    borderColor: colors.palette.white03,
    alignContent: 'center',
  } as ViewStyle,

  RemainderText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 15,
  } as TextStyle,

  TitleContainer: {
    paddingLeft: 20,
    marginTop: 12,
  } as ViewStyle,

  Title: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.regular,
    fontWeight: '600',
    color: colors.palette.black06,
  } as TextStyle,

  Tag: {
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 4.5,
    backgroundColor: colors.palette.greyE1E,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 12,
    lineHeight: 15,
    fontSize: 10,
    color: colors.palette.grey41,
  } as TextStyle,

  TagContainer: {
    flexDirection: 'row',
  },

  Thumbnail: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  WatchingText: {
    fontSize: 10,
    lineHeight: 15,
    fontWeight: '400',
    color: colors.palette.white,
  } as TextStyle,

  BlankView: {
    flex: 1,
  } as ViewStyle,

  YouTubeContainer: {
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  CoverDot: {
    top: 0,
    height: 50,
    width: '100%',
    position: 'absolute',
  } as ViewStyle,

  WebViewStyle: {
    opacity: 0.99,
  } as ViewStyle,

  BroadCast: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: colors.palette.white
  } as ViewStyle
})
