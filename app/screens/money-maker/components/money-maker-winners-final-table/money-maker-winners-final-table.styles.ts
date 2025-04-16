import { Device } from '@utils'
import { StyleSheet, ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SceneContainer: {
    flex: 1,
    maxHeight: Device.screenHeight
  } as ImageStyle,

  Container: {
    flexGrow: 1,
    marginHorizontal: 16
  } as ViewStyle,

  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginHorizontal: 16,
    paddingHorizontal: 16,
    borderColor: colors.palette.white
  } as ViewStyle,

  Arrow: {
    height: 12,
    width: 12
  } as ImageStyle,

  Title: {
    marginHorizontal: 8,
    color: colors.palette.yellowE1C,
    fontSize: 20,
    fontFamily: fonts.bold,
    textTransform: 'uppercase',
    textAlign: 'center'
  } as TextStyle,

  Rotate: {
    transform: [{ rotateZ: '-180deg' }]
  } as ImageStyle,

  PrizeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 4,
    marginBottom: 24
  } as ViewStyle,

  PrizeText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 14
  } as TextStyle,

  PrizeAmount: {
    fontFamily: fonts.bold
  } as TextStyle,

  ListContainer: {
    flex: 1
  } as ViewStyle,

  ListContentContainer: {
    paddingTop: 8,
    paddingBottom: 100
  } as ViewStyle
})
