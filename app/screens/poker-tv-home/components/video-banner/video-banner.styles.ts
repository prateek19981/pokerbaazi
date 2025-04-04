import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

const SCREEN_WIDTH = Device.windowWidth
const BANNER_WIDTH_REFERENCE = 360
const BANNER_HEIGHT_REFERENCE = 279
const BANNER_HEIGHT_RATIO = BANNER_HEIGHT_REFERENCE / BANNER_WIDTH_REFERENCE

export const styles = StyleSheet.create({
  SectionContainer: { width: SCREEN_WIDTH, marginBottom: 24 },
  PlayerContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * BANNER_HEIGHT_RATIO,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden'
  },
  MuteButtonContainer: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.blackH24,
    borderRadius: 32,
    width: 32,
    height: 32
  },
  PlayButtonContainer: { position: 'absolute', bottom: 16, left: 16, height: 40, width: 40 }
})
