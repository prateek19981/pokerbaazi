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
    marginTop: 23,
    marginHorizontal: 16,
    paddingHorizontal: 16,
    borderColor: colors.palette.white
  } as ViewStyle,

  Arrow: {
    height: 10,
    width: 40
  } as ImageStyle,

  Title: {
    marginHorizontal: 8,
    color: colors.palette.blue1FF,
    fontSize: 18,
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
    marginTop: 5,
    marginBottom: 12
  } as ViewStyle,

  PrizeText: {
    color: colors.palette.white,
    textTransform: 'uppercase',
    fontFamily: fonts.medium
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
