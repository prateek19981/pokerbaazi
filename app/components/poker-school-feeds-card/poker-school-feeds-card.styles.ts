import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {} as ViewStyle,

  TitleContainer: {
    paddingLeft: 20,
    marginTop: 12,
  } as ViewStyle,

  TagContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  Tag: {
    backgroundColor: colors.palette.greyE1E,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 12,
    lineHeight: 15,
    fontSize: 10,
    color: colors.palette.grey41,
  } as TextStyle,

  Title: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.regular,
    fontWeight: '600',
    color: colors.palette.black06,
  } as TextStyle,

  UpcomingEventContainer: {
    width: Device.screenWidth,
    height: 211,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  Thumbnail: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
  } as ImageStyle,

  DetailContainer: {
    ...StyleSheet.absoluteFillObject,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  } as ViewStyle,

  BroadCast: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: colors.palette.white,
  } as ViewStyle,

  RemainderButton: {
    borderRadius: 5,
    backgroundColor: colors.palette.white03,
    borderColor: colors.palette.white03,
  } as ViewStyle,

  RemainderText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 15,
  } as TextStyle,

  IconStyle: {
    marginRight: 5,
    borderRadius: 7,
    overflow: 'hidden',
  } as ViewStyle,

  YouTubeContainer: {
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  YouTubeIcon: {
    height: 40,
    width: 56,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.palette.angry,
    borderRadius: 16,
  } as ViewStyle,
})
