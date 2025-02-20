import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,
  ScreenContainer: {
    flexGrow: 1,
    backgroundColor: colors.palette.black
  } as ViewStyle,
  ScreenHeader: {
    backgroundColor: colors.transparent
  } as ViewStyle,
  Background: {
    flexGrow: 1
  } as ImageStyle,
  HeaderWinner: {
    height: 39,
    width: Device.screenWidth
  } as ImageStyle,
  HeaderImage: {
    height: '100%',
    width: '100%'
  } as ImageStyle,
  TitleContainer: {
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
    marginHorizontal: 16
  } as ViewStyle,
  Arrow: {
    height: 10,
    width: 40
  } as ImageStyle,
  Title: {
    color: colors.palette.greyD3D,
    marginHorizontal: 13,
    textTransform: 'uppercase',
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,
  Rotate: {
    transform: [{ rotateZ: '-180deg' }]
  } as ImageStyle,
  ViewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32
  } as ViewStyle,
  ViewAllText: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.medium,
    marginRight: 5
  } as TextStyle,
  CenterAlign: {
    alignItems: 'center'
  },
  LogoContainer: {
    height: 120,
    width: 97,
    alignSelf: 'center'
  },
  FlexFill: {
    flex: 1
  },
  TopContainer: {
    marginTop: 8
  }
})
