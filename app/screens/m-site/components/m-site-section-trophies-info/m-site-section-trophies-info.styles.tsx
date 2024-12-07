import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  TextContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  ImageContainer: {
    height: Device.horizontalScale(132),
    width: Device.horizontalScale(340),
    alignSelf: 'center',
    alignItems: 'center'
  } as ViewStyle,
  IconContainer: {
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: colors.palette.blue67,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6
  } as ViewStyle,
  Icon: {
    marginLeft: 2
  } as ViewStyle,
  Image: {
    height: '100%',
    width: '100%'
  } as ImageStyle,
  Container: {
    backgroundColor: colors.palette.blueF4,
    paddingHorizontal: 16,
    paddingTop: 25,
    paddingBottom: 16
  } as ViewStyle,
  Title: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 24,
    color: colors.palette.black212,
    marginBottom: 8
  } as TextStyle,
  Content: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 20,
    color: colors.palette.black80
  } as TextStyle,
  CardContainer: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16
  } as ViewStyle,
  Spacer: {
    marginBottom: 16
  } as ViewStyle,
  RedirectionText: {
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle,
  HighlightedText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 21,
    color: colors.palette.blue67
  } as TextStyle
}))
