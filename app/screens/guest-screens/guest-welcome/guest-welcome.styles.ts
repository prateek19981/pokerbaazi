import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const PADDING_BOTTOM = Device.insetBottom || 14
const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54
const PADDING_HORIZONTAL = 16

export const styles = StyleSheet.create({

  Wrapper: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.black00,
    paddingTop: Device.insetTop + 30,
  } as ViewStyle,

  VideoStyle: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    position: 'absolute',
    top: 0,
    left: 0,
  },

  VideoOverlay: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: colors.palette.black50
  } as ViewStyle,

  LogoContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MainLogo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SubLogoText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 20,
    marginTop: 10,
  } as TextStyle,

  LogoImage: {
    width: 54,
    height: 54,
    marginRight: 10,
  } as ImageStyle,

  LogoText: {

  },

  BottomContainer: {
    width: Device.screenWidth,
    paddingHorizontal: PADDING_HORIZONTAL,
    paddingBottom: PADDING_BOTTOM,
    alignItems: 'center',
    paddingTop: 24,
    backgroundColor: Device.isAndroid ? colors.palette.black60 : colors.palette.transparent,
  } as ViewStyle,

  StartButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: Math.min(Device.screenWidth - (PADDING_HORIZONTAL * 2), 500),
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  SubmitIcon: {
    width: 16,
    height: 16,
    marginRight: 10
  },

  BottomActionContainer: {
    marginTop: 20,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContactTextOne: {
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  ContactTextTwo: {
    fontSize: 15,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginLeft: 6,
  } as TextStyle,
})
