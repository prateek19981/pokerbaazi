import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    width: (Device.screenWidth - 48) / 2,
    height: 322,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.palette.white1F,
    overflow: 'hidden'
  } as ViewStyle,
  Lottie: {
    width: 42 * WIDTH_SCALE,
    height: 20 * WIDTH_SCALE,
    position: 'absolute',
    top: 6 * WIDTH_SCALE,
    left: -6 * WIDTH_SCALE,
    zIndex: 10
  } as ImageStyle,

  HomeScreenContainer: {
    width: (Device.screenWidth - 48) / 2,
    height: 322,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.white1F,
    backgroundColor: colors.palette.whiteT04
  } as ViewStyle,
  ImageCover: {
    width: (Device.screenWidth - 52) / 2,
    height: 276,
    borderColor: colors.palette.white1F,
    borderRadius: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden'
  } as ImageStyle,
  PlayIcon: {
    height: 32,
    width: 32
  } as ImageStyle,
  TitleContainer: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    height: 65,
    marginBottom: -2,
    justifyContent: 'flex-end'
  } as ViewStyle,
  Title: {
    fontSize: 12,
    lineHeight: 15,
    padding: 8,
    color: colors.palette.greyF2,
    fontFamily: fonts.regular,
    fontWeight: '700'
  } as TextStyle,
  TimeIconParent: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingBottom: 8
  } as ViewStyle,
  TimeText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontWeight: '400'
  } as TextStyle,
  TimeTextParent: {
    paddingHorizontal: 4,
    height: 16,
    backgroundColor: colors.palette.blueW8,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    borderRadius: 4
  } as ViewStyle,
  BannerImageStyle: { borderRadius: 8 }
})
