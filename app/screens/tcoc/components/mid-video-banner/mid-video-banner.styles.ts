import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'
import { fonts, palette } from '@theme'
import { ViewStyle, TextStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360
export const PLAYER_WIDTH = 328 * WIDTH_SCALE
export const PLAYER_HEIGHT = 328 * WIDTH_SCALE
export const PLAYER_YT_HEIGHT = PLAYER_WIDTH * 9 / 16

export const styles = StyleSheet.create({
  SectionContainer: {
    width: '100%',
    marginBottom: 13,
    alignItems: 'center',
    padding: 16,
    overflow: 'hidden'
  } as ViewStyle,

  SectionTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 0,
    color: palette.white,
    textAlign: 'center'
  } as TextStyle,

  SectionDesc: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginBottom: 16,
    color: palette.greyBDB,
    textAlign: 'center'
  } as TextStyle,

  TitleContainer: {
    width: '100%',
    paddingHorizontal: WIDTH_SCALE * 48,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Player: {
    width: PLAYER_WIDTH,
    height: '100%',
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  PlayerYT: {
    width: PLAYER_WIDTH,
    height: PLAYER_YT_HEIGHT,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  PlayerContainer: {
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    marginBottom: -36,
    borderRadius: 16,
    overflow: 'hidden',
    borderColor: palette.black212,
    borderWidth: 1,
    zIndex: 20
  } as ViewStyle,

  PlayerContainerYT: {
    width: PLAYER_WIDTH,
    height: PLAYER_YT_HEIGHT,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    borderColor: palette.black212,
    borderWidth: 1
  } as ViewStyle,

  VideoOverlayContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 32,
    marginBottom: 16,
    flexDirection: 'row',
    paddingHorizontal: 16
  } as ViewStyle,

  OverlayTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 8,
    alignItems: 'center'
  } as TextStyle,

  OverlayTitle: {
    fontSize: 12,
    color: palette.white
  } as TextStyle,

  MuteButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.blackH24,
    borderRadius: 32,
    width: 32,
    height: 32
  } as ViewStyle,

  ZoomButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.blackH24,
    borderRadius: 32,
    width: 32,
    height: 32,
    marginLeft: 16
  } as ViewStyle,

  PlayButtonContainer: {},

  ViewMoreContainer: {
    backgroundColor: palette.whiteF14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 16,
    height: 32,
    borderRadius: 32,
    overflow: 'hidden'
  } as ViewStyle,

  ViewMoreText: {
    fontSize: 12,
    color: palette.white
  } as TextStyle,

  Gradient: {
    width: WIDTH_SCALE * 328,
    height: 106,
    position: 'absolute',
    bottom: -4 // NOTE: offsetting the gradient, do not remove.
  } as ViewStyle,

  FullScreenBackgroundOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    height: Device.screenHeight,
    width: Device.screenWidth
  } as ViewStyle,

  BlackBackgroundScreen: {
    flex: 1,
    backgroundColor: palette.black00
  } as ViewStyle,

  TabCont: {
    borderWidth: 1,
    borderColor: palette.grey646,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  } as ViewStyle,

  TabText: {
    color: palette.grayBD,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  TabContSelected: {
    backgroundColor: palette.blue06,
    borderColor: palette.blue06
  } as ViewStyle,

  TabTextSelected: {
    color: palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  TabsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16
  } as ViewStyle,

  PlayerName: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: palette.white
  } as TextStyle,

  Text1: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: palette.grey909
  } as TextStyle,

  Text2: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: palette.grayDA
  } as TextStyle,

  Text3: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: palette.grey909,
    marginLeft: 10,
    marginRight: 10
  } as TextStyle,

  BottomCont: {
    backgroundColor: palette.whiteT04,
    paddingTop: 40,
    width: '100%',
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16
  } as ViewStyle,

  BottomTextCont: {
    flexDirection: 'row'
  } as ViewStyle,

  Text4: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    color: palette.blueB5D
  } as TextStyle,

  WonImageBg: {
    height: 32,
    width: 270,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12
  } as ImageStyle
})
