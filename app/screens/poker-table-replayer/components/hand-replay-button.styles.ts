import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const AnimatedButtonSize = 22

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center'
  },
  PlayButtonContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    height: 22,
    aspectRatio: 1,
    borderRadius: 11,
    marginLeft: 22,
    backgroundColor: colors.palette.white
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
    backgroundColor: colors.palette.white
  },
  PlayButton: {
    height: 20,
    aspectRatio: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueFD5,
    paddingLeft: 2
  },
  HandReplayTextContainer: {
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.palette.lightBlue,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 55,
    paddingRight: 10
  },
  HandReplayText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.palette.white,
    marginRight: 5,
    marginBottom: 2
  }
})
