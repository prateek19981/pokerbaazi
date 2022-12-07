import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ChipsCreditedText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white06,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  ButtonContainer: {
    width: '68%',
    marginBottom: 40,
    alignSelf: 'center',
  },

  ChipsLeftImage: {
    position: 'absolute',
    top: 10,
    left: -10,
    width: 50,
    height: 50,
    zIndex: 12,
  },

  ChipsRightImage: {
    position: 'absolute',
    top: 10,
    right: -10,
    width: 50,
    height: 50,
    zIndex: 12,
  },

  SingleChipLeftImage: {
    position: 'absolute',
    top: -8,
    left: 0,
    width: 15,
    height: 15,
  },

  SingleChipRightImage: {
    position: 'absolute',
    top: -8,
    right: 0,
    width: 15,
    height: 15,
  },

  StartPlayingButton: {
    width: '100%',
    backgroundColor: colors.palette.green44A,
    borderRadius: 8,
    paddingVertical: 15,
  },

  ButtonText: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    zIndex: 12
  },

  Overflow: {
    overflow: 'hidden'
  },

  BlocksContainer: {
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    left: -35,
    zIndex: 11,
  },

  Block1: {
    top: -2,
    width: 5,
    height: 70,
    backgroundColor: colors.palette.greenD93,
    transform: [{ rotate: '10deg' }],
  },

  Block2: {
    top: -2,
    marginLeft: 3,
    width: 15,
    height: 70,
    backgroundColor: colors.palette.greenD93,
    transform: [{ rotate: '10deg' }],
  },
})
