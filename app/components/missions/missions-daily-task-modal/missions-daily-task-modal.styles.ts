import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  Container: {
    flex: 1,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  ContainerBackground: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  HandleIndicatorStyle: {
    display: 'none'
  } as ViewStyle,

  Backdrop: {
    width: Device.screenWidth,
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.palette.black25
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.palette.white,
    borderTopStartRadius: 20,
    borderTopEndRadius: 20,
    maxHeight: '80%',
    overflow: 'hidden'
  } as ViewStyle,

  TopHandle: {
    height: 5,
    width: 54,
    marginTop: 15,
    alignSelf: 'center',
    backgroundColor: colors.palette.black,
    borderRadius: 3
  } as ViewStyle,

  HeaderGradient: {
    borderTopEndRadius: 16,
    borderTopStartRadius: 16
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HeaderBar: {
    height: 2,
    width: 25
  } as ViewStyle,

  HeaderText: {
    paddingVertical: 10,
    marginHorizontal: 10,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 25
  } as TextStyle,

  SubHeaderText: {
    paddingVertical: 10,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.grey646,
    fontSize: 15
  } as TextStyle,

  Footer: {
    height: 80
  } as ViewStyle

})
