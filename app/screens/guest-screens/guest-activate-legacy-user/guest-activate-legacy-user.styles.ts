import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const PADDING_TOP = 10
const PADDING_BOTTOM = Device.isIOS ? Device.insetBottom || 14 : Device.insetBottom || 14
const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54

export const styles = StyleSheet.create({
  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black0E,
  } as ViewStyle,

  LoginContainer: {
    minHeight: Device.isIOS ? 200 : 200,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.modalBackgroundColor,
    paddingHorizontal: 30,
    paddingTop: PADDING_TOP,
    paddingBottom: PADDING_BOTTOM,
    zIndex: 90,
    justifyContent: 'space-between',
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1,
  } as ViewStyle,

  StartButtonContainer: {
    marginTop: 18,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  DisabledButton: {
    backgroundColor: colors.palette.grey558,
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  BgImageContainer: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  BrandLogoContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  } as ViewStyle,

  TitleContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TitleImage: {
    height: '38%',
    width: '48%',
  } as ImageStyle,

  Infographic: {
    height: Device.windowWidth * 0.82,
    width: Device.windowWidth * 0.82,
    position: 'absolute',
    alignSelf: 'center',
  } as ImageStyle,

  InfographicLeft: {
    height: 100,
    width: 50,
    position: 'absolute',
    marginTop: Device.windowWidth * 0.41,
  } as ImageStyle,

  InfographicRight: {
    height: 100,
    width: 50,
    position: 'absolute',
    right: 0,
    marginTop: Device.windowWidth * 0.86,
  } as ImageStyle,

  TitleText: {
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    marginTop: 24,
  } as TextStyle,

  SubTitleText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    width: 224,
    textAlign: 'center',
    marginTop: 8,
  } as TextStyle,

  InputContainer: {
    marginTop: 20,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black50,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
  } as ViewStyle,

  InputCommonText: {
    height: BUTTON_HEIGHT,
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  CountryCodeContainer: {
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black15,
    marginLeft: 22,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  CountryCode: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  NumberInput: {
    marginLeft: 10,
    paddingRight: 8,
    width: '90%',
  } as TextStyle,

  DescriptiveText: {
    textAlign: 'left',
    marginTop: 8,
    marginLeft: 4,
    color: colors.palette.greyA6A,
    fontSize: 12,
  } as TextStyle,

  ErrorText: {
    textAlign: 'right',
    marginTop: 8,
    color: colors.palette.red4E,
    fontSize: 12,
  } as TextStyle,

  ReceiveOTPContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,
})
