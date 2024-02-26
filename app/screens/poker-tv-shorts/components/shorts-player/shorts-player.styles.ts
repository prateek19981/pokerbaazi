import { YOUTUBE_SHORTS_FRAME_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ViewStyle, StyleSheet, TextStyle } from 'react-native'

export const styles = StyleSheet.create({
  WebViewContent: {
    flex: 1,
    height: YOUTUBE_SHORTS_FRAME_HEIGHT,
  } as ViewStyle,
  LoaderBackground: {
    height: YOUTUBE_SHORTS_FRAME_HEIGHT,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 9999,
    backgroundColor: colors.palette.black00
  } as ViewStyle,
  PlayPauseButton: {
    top: '45%',
    position: 'absolute',
    alignSelf: 'center',
  } as ViewStyle,
  ShareButton: {
    top: 0,
    height: 50,
    right: 0,
    width: '20%',
    position: 'absolute',
  } as ViewStyle,
  BackButton: {
    position: 'absolute',
    top: Device.isAndroid ? 85 : 65,
    right: Device.isAndroid ? 28 : 12,
  } as ViewStyle,
  MuteButton: {
    bottom: 60,
    position: 'absolute',
    zIndex: 9999,
    right: 16,
  } as ViewStyle,
  CategoryButton: {
    bottom: 60,
    position: 'absolute',
    zIndex: 9999,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    width: '75%',
  } as ViewStyle,
  CategoryTitle: {
    fontSize: 16,
    lineHeight: 19,
    marginRight: 4,
    fontFamily: fonts.semibold,
    color: colors.palette.greyE9E,
  } as TextStyle,
  Loader: {
    backgroundColor: colors.palette.blackT80,
    alignSelf: 'center',
    height: 70,
    width: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2
  } as ViewStyle,
})
