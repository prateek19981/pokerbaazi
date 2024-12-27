import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  EndOnContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomRightRadius: 24,
    borderBottomLeftRadius: 24,
    backgroundColor: colors.palette.blueF4,
    marginBottom: 12
  } as ViewStyle,

  EndOnClock: {
    height: 12,
    width: 12,
    marginRight: 4
  } as ImageStyle,

  EndOnDot: {
    width: 2,
    height: 2,
    borderRadius: 2,
    marginRight: 2,
    backgroundColor: colors.palette.grayBE
  } as ViewStyle,

  EndOnText: {
    fontSize: 10,
    lineHeight: 14,
    marginRight: 2
  } as ViewStyle,

  EndOnTextMedium: {
    fontFamily: fonts.medium
  } as ViewStyle,

  HeaderOverflow: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1
  } as ViewStyle,

  ScrollableHeaderBackground: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  Body: {
    backgroundColor: colors.palette.white,
    paddingBottom: 60
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    paddingBottom: 4
  } as TextStyle,

  SubText: {
    flex: 1,
    marginRight: 10,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212
  } as TextStyle
}))
