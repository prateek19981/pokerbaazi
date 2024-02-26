import { ViewStyle, StyleSheet, TextStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { YOUTUBE_SHORTS_FRAME_HEIGHT } from '@constants'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blue01F,
    height: YOUTUBE_SHORTS_FRAME_HEIGHT,
    marginTop: Device.statusBarHeight,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 9999,
    paddingHorizontal: 32,
  } as ViewStyle,
  IconContainer: {
    backgroundColor: colors.palette.redE1B,
    justifyContent: 'center',
    alignItems: 'center',
    height: 64,
    width: 64,
    borderRadius: 32,
    alignSelf: 'center',
    marginBottom: 16,
  } as ViewStyle,
  ConnectionTitle: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.medium,
    alignSelf: 'center',
    lineHeight: 21,
  } as TextStyle,
  ConnectionDescription: {
    color: colors.palette.grayBD,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 17,
  } as TextStyle,
  Button: {
    backgroundColor: colors.palette.green0F,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: 136,
    height: 40,
    marginTop: 24,
    alignSelf: 'center',
  } as ViewStyle,
  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.medium,
  } as TextStyle,
})
