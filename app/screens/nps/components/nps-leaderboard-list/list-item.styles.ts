import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const ITEM_HEIGHT = (Device.screenWidth - 66) * 0.16216216216216217
export const makeStyles = createStyleSheet((colors) => ({
  CardContainer: {
    position: 'relative',
    height: ITEM_HEIGHT,
    marginVertical: 6
  } as ViewStyle,

  UserInnerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RankBox: {
    width: 20,
    marginLeft: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TextPrimaryBlack: {
    marginRight: 12,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'flex-start',
    marginRight: 30,
    marginLeft: 16,
    justifyContent: 'center'
  } as ViewStyle,

  RankIconStyle: {
    position: 'absolute',
    top: -4,
    left: 8,
    width: 34,
    height: 28
  } as ImageStyle,

  TextParagraph: {
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  TextPrimary: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as TextStyle,

  StatePrimary: {
    marginTop: 2,
    fontSize: 10,
    lineHeight: 14,
    color: colors.palette.grey909,
    textAlign: 'left'
  } as TextStyle,

  AvatarImgBox: {
    height: 32,
    width: 32,
    borderRadius: 16,
    marginLeft: 16,
    overflow: 'hidden'
  } as ViewStyle,

  AvatarImg: {
    height: 32,
    width: 32
  } as ImageStyle,

  QualifierStyle: {
    height: 24,
    width: 24,
    marginHorizontal: 12
  } as ImageStyle
}))
