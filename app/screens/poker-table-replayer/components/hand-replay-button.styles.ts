import { StyleSheet } from "react-native"
import { colors } from '@theme'

export const AnimatedButtonSize = 32

export const styles = StyleSheet.create({
  Container: {
    height: 48,
    justifyContent: 'center',
  },
  PlayButtonContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    aspectRatio: 1,
    borderRadius: 25,
    backgroundColor: colors.modalHeaderBackgroundColor
  },
  PlayButtonContainerShort: {
    backgroundColor: colors.palette.blueFD5,
    height: 40
  },
  PlayButtonAnimatedContainer: {
    height: AnimatedButtonSize,
    aspectRatio: 1,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue529,
  },
  PlayButton: {
    height: 32,
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueFD5,
    paddingLeft: 4,
  },
  HandReplayTextContainer: {
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 60,
    paddingRight: 10,
  },
  HandReplayText: {
    fontWeight: '500',
    fontSize: 16,
    color: colors.palette.white,
    marginRight: 20,
  }
})
