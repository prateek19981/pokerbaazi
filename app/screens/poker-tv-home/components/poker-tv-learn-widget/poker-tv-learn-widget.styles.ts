import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ParentContainer: {
    width: WIDTH,
    paddingHorizontal: 16,
    marginBottom: 24
  } as ViewStyle,
  Container: {
    backgroundColor: colors.palette.white004,
    borderRadius: 12,
    height: 116 * WIDTH_SCALE,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,
  Title: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 20
  },
  TitleContainer: {
    marginBottom: 4
  },
  SubTitle: {
    color: colors.palette.greyD3D,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 12
  },
  SubTitleContainer: {
    marginBottom: 16
  },
  ImageBackground: {
    borderRadius: 12,
    width: 80 * WIDTH_SCALE,
    height: 80 * WIDTH_SCALE,
    backgroundColor: colors.palette.white0A,
    marginBottom: 4,
    justifyContent: 'center',
    alignItems: 'center'
  },
  ImageContainer: {
    width: 64 * WIDTH_SCALE,
    height: 64 * WIDTH_SCALE
  },
  ImageStyle: {
    width: '100%',
    height: '100%'
  },
  ButtonStyle: {
    width: 110 * WIDTH_SCALE,
    height: 32 * WIDTH_SCALE,
    borderWidth: 1,
    borderColor: colors.palette.white,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  ButtonText: {
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    marginRight: 4
  }
})
