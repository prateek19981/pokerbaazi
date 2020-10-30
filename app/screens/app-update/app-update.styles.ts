import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const scaleRatio = Device.windowWidth / 375

const FOOTER_CONTAINER_HEIGHT = Device.windowHeight / 2
const LOGO_SIZE = scaleRatio * 96

export const LOGO_TRANSLATE_Y = FOOTER_CONTAINER_HEIGHT / 2

export const styles = StyleSheet.create({

  Container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.white,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  Logo: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  } as ImageStyle,

  LogoTextContainer: {
    height: 36,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: FOOTER_CONTAINER_HEIGHT + LOGO_TRANSLATE_Y - LOGO_SIZE,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  LogoText: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 24,
    lineHeight: 32,
  } as TextStyle,

  LogoTextSuper: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 8,
  } as TextStyle,

  FooterContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: FOOTER_CONTAINER_HEIGHT,
    overflow: 'hidden',
  } as ViewStyle,

  FooterImage: {
    position: 'absolute',
    bottom: 0,
    resizeMode: 'contain',
    width: Device.windowWidth,
    height: 428 * (Device.windowWidth / 375),
  } as ImageStyle,

  ProgressBarContainer: {
    position: 'absolute',
    paddingTop: 50,
    height: Device.windowHeight,
    width: Device.windowWidth,
    alignItems: 'center',
    justifyContent: 'center',
  } as TextStyle,

  Confirm: {
    zIndex: 2,
    position: 'absolute',
    paddingTop: 50,
    height: Device.windowHeight,
    width: Device.windowWidth,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  Button: {
    backgroundColor: colors.palette.cyan01,
    marginRight: 5,
    marginLeft: 5,
  } as ViewStyle,

  Video: {
    position: 'absolute',
    width: Device.windowHeight * (1124 / 2436),
    height: Device.windowHeight
  }
})
