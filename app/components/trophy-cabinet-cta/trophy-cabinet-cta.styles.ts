import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE = Device.windowHeight / 780
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden'
  } as ViewStyle,

  BackgroundImage: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingTop: 16
  } as ImageStyle,

  BackgroundImageStyle: {
    borderRadius: 20
  } as ImageStyle,

  MainTextStyle: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,

  SubTextStyle: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.greyD3D,
    marginTop: 4
  } as TextStyle,

  ButtonStyle: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
    marginTop: 16,
    flexDirection: 'row',
    alignSelf: 'flex-start'
  } as ViewStyle,

  ButtonText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04,
    paddingHorizontal: 4,
    lineHeight: 24
  } as TextStyle,

  CabinetImageContainer: {
    width: 100 * WIDTH_SCALE,
    height: 100 * WIDTH_SCALE,
    maxWidth: 100 * WIDTH_SCALE,
    maxHeight: 100 * WIDTH_SCALE
  } as ViewStyle,

  TrophyImageContainer: {
    width: 88 * WIDTH_SCALE,
    height: 88 * WIDTH_SCALE,
    maxWidth: 88 * WIDTH_SCALE,
    maxHeight: 88 * WIDTH_SCALE
  } as ViewStyle,

  TrophyImageStyle: {
    width: '100%',
    height: '100%',
    position: 'absolute'
  } as ImageStyle,

  CabinetImageStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  TitleTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '90%'
  } as ViewStyle,

  IconWrapper: {
    marginLeft: 4
  } as ViewStyle,

  ContainerWrapper: {
    flex: 1
  }
})
