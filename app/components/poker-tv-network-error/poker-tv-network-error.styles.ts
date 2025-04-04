
import { ViewStyle, StyleSheet, TextStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts, palette } from '@theme'
import { YOUTUBE_SHORTS_FRAME_HEIGHT } from '@constants'

export const styles = StyleSheet.create({
  HeaderContainer: {
    position: 'absolute',
    top: 0,
    backgroundColor: palette.black0F,
    zIndex: 1
  } as ViewStyle,

  ScreenContainer: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AbsoluteContainer: {
    backgroundColor: palette.black0F,
    height: Device.screenHeight,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 9999
  } as ViewStyle,
  FlexContainer: {
    backgroundColor: palette.black0F,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%'
  } as ViewStyle,

  IconContainer: {
    backgroundColor: colors.palette.redE1B,
    justifyContent: 'center',
    alignItems: 'center',
    height: 64,
    width: 64,
    borderRadius: 32,
    alignSelf: 'center',
    marginBottom: 16
  } as ViewStyle,
  ConnectionTitle: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.medium,
    alignSelf: 'center',
    lineHeight: 22
  } as TextStyle,
  ConnectionDescription: {
    color: colors.palette.grayBD,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18
  } as TextStyle,
  Button: {
    backgroundColor: colors.palette.green0F,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: 136,
    height: 40,
    marginTop: 24,
    alignSelf: 'center'
  } as ViewStyle,
  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium
  } as TextStyle
})
