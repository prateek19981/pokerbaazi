import { Dimensions, ImageStyle, Platform, StyleSheet, TextStyle } from 'react-native'
import { colors } from '@theme'
import { grid } from './common.styles'

const absolute = { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }

export const styles = StyleSheet.create({
  amountText: {
    alignItems: 'flex-start',
    color: colors.palette.yellowE3,
    fontFamily: 'FiraSans-Medium',
    fontSize: 16,
    justifyContent: 'flex-start',
    position: 'absolute',
    zIndex: 110,
  },
  particle: {
    height: 10,
    left: 0,
    top: 0,
    width: 10,
  },

  winner: {
    height: 60,
    position: 'absolute',
    width: 60,
    zIndex: 0,
  },
  winnerImage: {
    height: 120,
    left: -30,
    position: 'absolute',
    top: -30,
    width: 120,
    zIndex: 200,
  },

  winnerLabel: {
    alignItems: 'center',
    backgroundColor: colors.palette.black,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    left: 365 / 2 - 100 / 2,
    margin: 2,
    top: 560 / 2 - 16 / 2,
    width: 100,
  },

  winnerText: {
    color: colors.palette.white,
    fontFamily: 'FiraSans-Regular',
  },
})
