import { fonts, palette } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ModalStyle: {
    width: Device.screenWidth
  } as ViewStyle,

  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  MainContainer: {
    backgroundColor: palette.black0F,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: palette.grey313
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderText: {
    fontSize: 20,
    lineHeight: 24,
    marginTop: 24,
    marginBottom: 8,
    fontFamily: fonts.bold,
    color: palette.white,
    textAlign: 'center',
    marginHorizontal: 16
  } as TextStyle,

  DescriptionText: {
    fontSize: 10,
    lineHeight: 12,
    marginBottom: 16,
    fontFamily: fonts.regular,
    color: palette.greyA6A,
    marginHorizontal: 16,
    textAlign: 'center'
  } as TextStyle,

  PointsContainer: {
    marginTop: 20,
    backgroundColor: palette.grey4FA,
    padding: 12,
    borderRadius: 6
  } as ViewStyle,

  InfoHeader: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: palette.black212,
    marginBottom: 4
  } as TextStyle,

  InfoText: {
    fontSize: 12,
    lineHeight: 16,
    color: palette.gre7A7
  } as TextStyle,

  ButtonContainer: {
    paddingVertical: 12,
    backgroundColor: palette.white,
    borderRadius: 8,
    marginBottom: 32,
    width: Device.screenWidth - 32,
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: palette.black212,
    fontFamily: fonts.medium
  } as ViewStyle,

  DisabledButtonText: {
    fontSize: 16,
    lineHeight: 24,
    color: palette.gre7A7,
    fontFamily: fonts.medium
  } as TextStyle,

  SecondaryText: {
    marginTop: 4,
    marginBottom: 24,
    fontSize: 10,
    lineHeight: 12,
    color: palette.gre7A7,
    alignSelf: 'flex-end',
    marginRight: 24
  } as TextStyle,

  SelectedSecondaryText: {
    marginTop: 4,
    marginBottom: 24,
    fontSize: 10,
    lineHeight: 12,
    color: palette.white,
    alignSelf: 'flex-end',
    marginRight: 24
  } as TextStyle,

  InputContainer: {
    paddingHorizontal: 16,
    marginHorizontal: 24,
    paddingVertical: 16,
    height: 96,
    borderRadius: 8,
    backgroundColor: palette.whiteT04,
    width: Device.screenWidth - 48
  } as ViewStyle,

  Border: {
    borderWidth: 1,
    borderColor: palette.white
  } as ViewStyle,

  InputStyle: {
    paddingTop: 0,
    fontSize: 12,
    color: palette.white,
    padding: 0,
    textAlign: 'left',
    textAlignVertical: 'top',
    height: '100%'
  } as ViewStyle,

  CrossContainer: {
    position: 'absolute',
    right: 14,
    top: 19,
    paddingHorizontal: 5,
    zIndex: 2
  } as ViewStyle,

  Container: {
    backgroundColor: palette.white,
    borderColor: palette.whiteO1
  } as ViewStyle,

  DisabledButton: {
    paddingVertical: 12,
    backgroundColor: palette.white12,
    borderRadius: 8,
    marginBottom: 32,
    alignItems: 'center',
    width: Device.screenWidth - 32
  } as ViewStyle,

  EmojiStyle: {
    width: 32 * WIDTH_SCALE,
    aspectRatio: 1
  } as ImageStyle,

  EmojiStyleContainer: {
    width: 52.8 * WIDTH_SCALE,
    height: 52.8 * WIDTH_SCALE,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.white00,
    borderWidth: 1,
    borderColor: palette.black212
  } as ViewStyle,

  SelectedEmojiStyleContainer: {
    width: 52.8 * WIDTH_SCALE,
    height: 52.8 * WIDTH_SCALE,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.grey373,
    borderWidth: 1,
    borderColor: palette.black212
  } as ViewStyle,

  RatingContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24
  } as ViewStyle,

  EmojiText: {
    fontSize: 10,
    lineHeight: 12,
    color: palette.gre7A7,
    fontFamily: fonts.regular,
    alignSelf: 'center',
    marginTop: 4
  } as TextStyle,

  SelectedEmojiText: {
    fontSize: 10,
    lineHeight: 12,
    color: palette.white,
    fontFamily: fonts.regular,
    alignSelf: 'center',
    marginTop: 4
  } as TextStyle,

  CustomLottieView: {
    width: 52.8 * WIDTH_SCALE,
    height: 52.8 * WIDTH_SCALE
  } as ImageStyle,

  Heading: {
    color: palette.white,
    fontSize: 20,
    marginBottom: 8,
    lineHeight: 24,
    fontFamily: fonts.semibold
  } as TextStyle,

  SubHeading: {
    color: palette.greyA6A,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16
  } as TextStyle,

  SuccessView: {
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: palette.black0F,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: palette.grey010
  } as TextStyle,

  CircleTickIcon: {
    height: 80 * WIDTH_SCALE,
    width: 80 * WIDTH_SCALE,
    marginTop: 4,
    marginBottom: -12
  } as ImageStyle,

  OkayButton: {
    backgroundColor: palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    borderRadius: 8,
    marginTop: 24,
    width: '100%',
    marginBottom: 32
  } as ViewStyle,

  OkayButtonText: {
    color: palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold
  } as TextStyle,
  AnimatedSuccessContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})
