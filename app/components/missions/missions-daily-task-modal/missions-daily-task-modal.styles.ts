import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: Device.windowHeight * 0.35
  } as ViewStyle,

  ContainerBackground: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  MissionFlatListHorizontalContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  MissionFlatList: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  HeaderContainer: {
    shadowColor: colors.palette.greyCC,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: colors.palette.grayF9,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  } as ViewStyle,

  HeaderMissionTargetIcon: {
    height: 48,
    width: 48
  } as ImageStyle,

  HeaderText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    marginVertical: 5
  } as TextStyle,

  HeaderSubText: {
    fontSize: 12,
    color: colors.palette.black00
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

  Backdrop: {
    width: Device.screenWidth,
    flex: 1,
    justifyContent: 'flex-end'
  } as ViewStyle,

  Loading: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Footer: {
    height: 80
  } as ViewStyle
})
