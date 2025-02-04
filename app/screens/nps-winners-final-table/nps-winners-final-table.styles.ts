import { Device } from '@utils'
import { StyleSheet, ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SceneContainer: {
    flex: 1,
    maxHeight: Device.screenHeight,
    backgroundColor: colors.palette.black102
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
    color: colors.palette.yellowF7,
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
  } as ViewStyle,

  ErrorImage: {
    height: 124,
    width: 124
  } as ImageStyle,

  ErrorDetailStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,

  ErrorInfoStyle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey242
  } as TextStyle,

  ActionText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  ButtonStyle: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8
  } as ViewStyle
})
