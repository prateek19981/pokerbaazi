import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  ConfettiLottieContainer: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    zIndex: 5
  } as ViewStyle,

  ConfettiLottie: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.7 }, { translateY: -30 }]
  },

  TournamentRankBadge: {
    position: 'absolute',
    top: -6,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    width: 26,
    height: 23
  },
  AicStripStyle: {
    marginHorizontal: 16
  }
})
