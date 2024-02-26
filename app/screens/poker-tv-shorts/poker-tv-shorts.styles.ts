import { YOUTUBE_SHORTS_FRAME_HEIGHT } from '@constants'
import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Background: {
    flex: 1,
    backgroundColor: colors.palette.black00,
  },
  SafeView: {
    backgroundColor: colors.palette.black00,
    height: Device.statusBarHeight,
  } as ViewStyle,
  FlatlistHeight: {
    height: YOUTUBE_SHORTS_FRAME_HEIGHT,
  } as ViewStyle,
  ScreenCover: {
    backgroundColor: colors.palette.black00,
    height: YOUTUBE_SHORTS_FRAME_HEIGHT,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  BottomSafeView: {
    position: 'absolute',
    backgroundColor: colors.palette.transparent,
    width: '100%',
    height: 45,
    bottom: 0,
    zIndex: 9999,
  } as ViewStyle,
})
