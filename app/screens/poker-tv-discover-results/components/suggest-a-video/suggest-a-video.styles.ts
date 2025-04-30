import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    marginTop: 16,
    backgroundColor: colors.palette.white004,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  Title: {
    color: colors.palette.white,
    fontSize: 20,
    fontFamily: fonts.semibold,
    lineHeight: 24
  } as TextStyle,

  TitleContainer: {
    marginBottom: 4
  } as ViewStyle,

  SubTitle: {
    color: colors.palette.greyF29,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18
  } as TextStyle,

  SubTitleContainer: {
    marginBottom: 16
  } as ViewStyle,

  ImageBackground: {
    borderRadius: 12,
    width: 80 * WIDTH_SCALE,
    height: 80 * WIDTH_SCALE,
    backgroundColor: colors.palette.white0A,
    marginBottom: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ImageContainer: {
    width: 48 * WIDTH_SCALE,
    height: 48 * WIDTH_SCALE
  } as ImageStyle,

  ImageStyle: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  ButtonStyle: {
    width: 142 * WIDTH_SCALE,
    height: 40 * WIDTH_SCALE,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.black212,
    fontSize: 14,
    lineHeight: 24,
    fontFamily: fonts.medium
  } as TextStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalViewContainer: {
    width: WIDTH,
    height: 304 * HEIGHT_SCALE,
    paddingTop: 24,
    backgroundColor: colors.palette.black0F,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center'
  } as ViewStyle,

  ModalTitleContainer: {
    marginBottom: 8
  } as ViewStyle,

  ModalTitle: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 24,
    color: colors.palette.white
  } as TextStyle,

  ModalSubTitleContainer: {
    marginBottom: 24
  } as ViewStyle,

  ModalSubTitle: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    textAlign: 'center'
  } as TextStyle,

  SearchBox: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 6,
    marginBottom: 16
  } as ViewStyle,

  SearchBoxStyle: {
    borderLeftWidth: 0
  } as ViewStyle,

  InputTextStyle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey646,
    fontSize: 12
  } as TextStyle,

  SearchInputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    backgroundColor: colors.palette.white004
  } as ViewStyle,

  DescriptionStyle: {
    marginBottom: 24
  } as TextStyle
})
