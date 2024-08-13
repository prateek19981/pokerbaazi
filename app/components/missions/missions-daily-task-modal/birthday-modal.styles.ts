import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  ShadowView: {
    backgroundColor: colors.palette.black75
  } as ViewStyle,
  Container: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: Device.windowHeight * 0.35,
    height: 295
  } as ViewStyle,

  ContainerBackground: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  HeaderContainer: {
    paddingVertical: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    flexDirection: 'column'
  } as ViewStyle,

  HeaderText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.blue04,
    marginLeft: 16
  } as TextStyle,

  HeaderSubText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.palette.black80,
    marginTop: 4,
    marginLeft: 16
  } as TextStyle,

  HandleIndicatorStyle: {
    display: 'none'
  } as ViewStyle,

  AbsoluteBackdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  FlexBackDrop: {
    flex: 1
  } as ViewStyle,

  ImageBackgroundStyle: {
    marginBottom: Device.screenHeight * 0.08
  } as ImageStyle,

  AnimationView: {
    position: 'absolute'
  } as ViewStyle
})
