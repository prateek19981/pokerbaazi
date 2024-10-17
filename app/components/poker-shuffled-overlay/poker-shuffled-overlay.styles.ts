import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
export const HEIGHT = Device.screenHeight

export const GRADIENT_COLORS = [colors.palette.blackTransparent, colors.palette.black00]
export const styles = StyleSheet.create({

  Container: {
    ...StyleSheet.absoluteFillObject,
    paddingTop: (Device.isAndroid ? StatusBar.currentHeight || 0 : Math.max(Device.insetTop, 20)) + 10,
    paddingBottom: 40,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    zIndex: 10
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Logo: {
    width: 32,
    height: 32
  } as ImageStyle,

  GradientContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 108
  },

  GradientContainerNone: {
    position: 'absolute',
    display: 'none'

  },

  HeaderRightContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderRightHiddenContainer: {
    display: 'none',
  } as ViewStyle,

  HeaderButton: {
    padding: 5,
    margin: 6
  } as ViewStyle,

  HeaderButtonCross: {
    padding: 5,
    margin: 6,
    transform: [{rotate: '45deg'}]
  } as ViewStyle,

  ShareButton: {} as ViewStyle,

  ShareButtonHidden: {
    display: 'none'
  } as ViewStyle,

  Share: {
    width: (184 * HEIGHT) / 780,
    height: (47 * HEIGHT) / 780
  } as ImageStyle,

  Slash: {
    position: 'absolute',
    height: 25,
    width: 2,
    backgroundColor: colors.palette.white,
    left: 12,
    top: 2,
    transform: [{ rotate: '30deg' }]
  } as ViewStyle
})
