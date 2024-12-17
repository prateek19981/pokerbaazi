import { HEADER_HEIGHT } from '@components'
import { Device } from '@utils'
import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

const HEADER_IMAGE_HEIGHT = 183

export const styles = StyleSheet.create({
  ScreenContainer: {
    flexGrow: 1
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.transparent
  } as ViewStyle,

  Logo: {
    height: HEADER_IMAGE_HEIGHT,
    width: Device.screenWidth,
    position: 'absolute',
    zIndex: -1
  } as ImageStyle,

  ContentContainerBackground: { flexGrow: 1, marginTop: HEADER_IMAGE_HEIGHT - HEADER_HEIGHT } as ViewStyle,
  Background: { flexGrow: 1 } as ImageStyle,

  HeaderContainer: {
    alignItems: 'center',
    marginBottom: 12,
    paddingTop: 16
  } as ViewStyle,

  HeaderChampion: {
    height: 39,
    width: 184
  } as ImageStyle,

  HeaderWinner: {
    height: 39,
    width: 133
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
  } as TextStyle
})
