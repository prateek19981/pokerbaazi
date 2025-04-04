import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { fonts, palette } from '@theme'

export const WIDTH_SCALE = Device.windowWidth / 360
export const PLAYER_WIDTH = 328 * WIDTH_SCALE
export const PLAYER_HEIGHT = 328 * WIDTH_SCALE

export const styles = StyleSheet.create({
  SectionContainer: {
    width: Device.windowWidth,
    marginBottom: 24,
    alignItems: 'center',
    padding: 16
  },
  SectionTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 0,
    color: palette.white,
    textAlign: 'center'
  },
  SectionDesc: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginBottom: 16,
    color: palette.greyBDB,
    textAlign: 'center'
  },
  TitleContainer: {
    width: '100%',
    paddingHorizontal: WIDTH_SCALE * 48,
    justifyContent: 'center',
    alignItems: 'center'
  },

  Player: {
    width: PLAYER_WIDTH,
    height: '100%',
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden'
  },

  PlayerContainer: {
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    borderColor: palette.black212,
    borderWidth: 1
  },
  VideoOverlayContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 32,
    marginBottom: 16,
    flexDirection: 'row',
    paddingHorizontal: 16
  },
  OverlayTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 8,
    alignItems: 'center'
  },
  OverlayTitle: { fontSize: 12, color: palette.white },
  MuteButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.blackH24,
    borderRadius: 32,
    width: 32,
    height: 32
  },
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
  },
  ViewMoreText: { fontSize: 12, color: palette.white },
  Gradient: {
    width: WIDTH_SCALE * 328,
    height: 106,
    position: 'absolute',
    bottom: -4
  } // offsetting the gradient.
})
